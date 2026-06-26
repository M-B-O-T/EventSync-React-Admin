import {Create, SimpleForm, TextInput, required, minLength,} from "react-admin";

export const SpeakerCreate = () => (
  <Create redirect="list">
    <SimpleForm>
      <TextInput source="name" validate={[required(), minLength(2)]} label="Nom" />
      <TextInput source="photoUrl" label="Photo" />
      <TextInput source="bio" multiline label="Biographie" />
    </SimpleForm>
  </Create>
);