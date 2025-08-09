-- CreateTable
CREATE TABLE "public"."clients" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "client_key" TEXT NOT NULL,

    CONSTRAINT "clients_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ehr_mappings" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "api_version" TEXT NOT NULL DEFAULT 'v1',
    "document_version" INTEGER NOT NULL,
    "mapping_key" TEXT NOT NULL,
    "data" JSONB NOT NULL,
    "variables" TEXT[],
    "client_id" INTEGER NOT NULL,

    CONSTRAINT "ehr_mappings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."users" (
    "id" SERIAL NOT NULL,
    "username" TEXT NOT NULL,
    "password" TEXT NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."questionnaires" (
    "id" SERIAL NOT NULL,
    "document_version" INTEGER NOT NULL,
    "api_version" TEXT NOT NULL DEFAULT 'v1',
    "ehr_mapping_key" TEXT NOT NULL,
    "data" JSONB NOT NULL,

    CONSTRAINT "questionnaires_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."patient_forms" (
    "id" SERIAL NOT NULL,
    "questionnaire_id" INTEGER NOT NULL,
    "data" JSONB NOT NULL,
    "patient_email" TEXT NOT NULL,

    CONSTRAINT "patient_forms_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "clients_client_key_key" ON "public"."clients"("client_key");

-- CreateIndex
CREATE UNIQUE INDEX "ehr_mappings_mapping_key_document_version_key" ON "public"."ehr_mappings"("mapping_key", "document_version");

-- CreateIndex
CREATE UNIQUE INDEX "users_username_key" ON "public"."users"("username");

-- AddForeignKey
ALTER TABLE "public"."ehr_mappings" ADD CONSTRAINT "ehr_mappings_client_id_fkey" FOREIGN KEY ("client_id") REFERENCES "public"."clients"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."patient_forms" ADD CONSTRAINT "patient_forms_questionnaire_id_fkey" FOREIGN KEY ("questionnaire_id") REFERENCES "public"."questionnaires"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
