import {Edit, SimpleForm, TextInput, DateTimeInput, ReferenceInput, SelectInput, ReferenceArrayInput, SelectArrayInput, required} from "react-admin";

export const SessionEdit = () => (
  <Edit redirect="list">
    <SimpleForm>
      <TextInput source="title" validate={[required()]} label="Titre" />
      <TextInput source="description" multiline label="Description" />

      <DateTimeInput source="startTime" validate={[required()]} label="Date de début" />
      <DateTimeInput source="endTime" validate={[required()]} label="Date de fin" />

      <ReferenceInput source="eventId" reference="events" >
        <SelectInput optionText="title" label="Événement" />
      </ReferenceInput>

      <ReferenceInput source="roomId" reference="rooms">
        <SelectInput optionText="name" label="Salle" />
      </ReferenceInput>

      <ReferenceArrayInput source="speakers" reference="speakers" >
        <SelectArrayInput optionText="name" label="ntervenants" />
      </ReferenceArrayInput>
    </SimpleForm>
  </Edit>
);