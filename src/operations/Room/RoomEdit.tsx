import {Edit, SimpleForm, TextInput, required, minLength} from "react-admin";

export const RoomEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="name" validate={[required(), minLength(2)]} label="Nom" />
    </SimpleForm>
  </Edit>
);