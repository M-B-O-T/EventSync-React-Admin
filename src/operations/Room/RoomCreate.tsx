import {Create, SimpleForm, TextInput, required, minLength} from "react-admin";

export const RoomCreate = () => (
  <Create redirect="list">
    <SimpleForm>
      <TextInput source="name" validate={[required(), minLength(2)]} label="Nom" />
    </SimpleForm>
  </Create>
);