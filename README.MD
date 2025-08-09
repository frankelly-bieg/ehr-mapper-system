## Description

Simple POC for saving different versions of EHR Mapping, with an integrated Question Builder

## Compile and run the project (development mode)

```bash
# the faster way
$ make dev

# or
$ docker-compose -f docker/development/docker-compose.yml --project-name ehr-mapper-system up --build
```

Go to [Login Page](http://localhost:5173/login)

## App Overview 

I recommend watching the video `app_demo.mp4` right next to this file.

The app consists of two sections:

- /admin -> This is used to create mappings. It's intended for privileged app users. These are paths that don't require much effort in terms of caching or queue systems, as they are for a limited group.
- /patient-form -> This is the path intended for the general public and is where we will implement all our efforts regarding performance and scalability (See Technical Overview below).

To use the app, simply:

- Go to the Login Page (you can leave this field empty) and click Enter.
- In the sidebar, click "EHR Mapping" and then "Create new mapping." A sample JSON will be displayed by default, but you can modify it to your liking. Click Save.
- In the sidebar, click "Questionnaire" -> "Create Questionnaire." Here you must select the Mapping you previously created and the questions you want related to each field.

To view a patient form, simply go to an already created questionnaire and a "View Questionnaire" button will appear at the top of the page. The questions you created will appear here. After filling them out and clicking "Submit," an example of what the payload that would be sent to the Client (or third-party API) would look like will appear on the screen.

## Scalability plan

Whenever possible, we will try to serve the user cached content from a CDN to avoid requests reaching our servers as much as possible. It should be noted that elements such as assets (images, .js, .css, etc.) or non-personalized API responses should be served from this layer by default.

For requests that do need to reach the servers, we will try to mitigate their processing costs as much as possible. These include:

- Query: A second cache layer with Redis will be implemented for processing-intensive tasks, and an index will be assigned to the database fields that will be queried.
- Mutations: Upon receiving a request (e.g., a Post), the request will be routed to a queue system (e.g., RabbitMQ) so that the available server instances (or processors) can process these requests at a safe rate, and at the same time, their processing can be retried without automatically losing the message.

### FE

To keep it simple, we'll compile the React app into static files so we can then deliver them from a CDN.

This app will only be used to display information; we'll avoid maintaining advanced or business logic as much as possible.

Only the minimum amount of data necessary will be sent to it, and client-level caching will be implemented if possible.

### BE
We need to avoid bottlenecks as much as possible, so to try to maintain control and still have fast response times, we will support the BE with several queue systems to process mutations at a safe pace, cloud functions to help with the processing of these queues and redis to save the results of heavy processes and reuse them.

## Architecture

- Fastly as a CDN:
- S3 -> To store FE assets (including the React app compiled in static files), Fastly will consume them from there to cache them.
- Kubernetes (to orchestrate the necessary number of running server instances)
- Redis
- RabbitMQ
- NestJS app
- Postgres (including its replicas)

## Data
Starting from the fact that we must record every change that occurs in an element, whether it is an EHR Mapping or a Questionnaire, the following would apply:

1- Each element will contain the following fields:

- item_name_key -> to differentiate a unique document
- document_version -> to track the different changes the current element has undergone
- api_version -> to know which version of our API this data is being processed with

2- Each mutation that is dispatched must be within a transaction

3- When an element needs to no longer appear in the UI or in our API, the "hidden" field will be updated instead of directly deleting it.

