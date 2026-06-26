import {
  Create,
  SimpleForm,
  TextInput,
  DateTimeInput,
  required,
  minLength,
} from "react-admin";

export const EventCreate = () => (
  <Create redirect="list">
    <SimpleForm>
      <TextInput source="title" validate={[required(), minLength(3)]} label="Titre" />
      <TextInput source="description" multiline validate={[required(), minLength(10)]} label="Description" />
      <TextInput source="location" validate={[required()]} label="Emplacement" />
      <TextInput source="imageUrl" label="Image" />
      <DateTimeInput source="startDate" validate={[required()]} label="Date de début" />
      <DateTimeInput source="endDate" validate={[required()]} label="Date de fin" />
    </SimpleForm>
  </Create>
);