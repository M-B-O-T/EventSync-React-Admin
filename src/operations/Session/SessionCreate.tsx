import {Create, SimpleForm, TextInput, DateTimeInput, ReferenceInput, SelectInput, ReferenceArrayInput, SelectArrayInput, required} from "react-admin";

export const SessionCreate = () => (
  <Create redirect="list">
    <SimpleForm>
      <TextInput source="title" validate={[required()]} label="Titre" />
      <TextInput source="description" multiline label="Description" />

      <DateTimeInput source="startTime" validate={[required()]} label="Date de début" />
      <DateTimeInput source="endTime" validate={[required()]} label="Date de fin" />

      <ReferenceInput source="eventId" reference="events">
        <SelectInput optionText="title" />
      </ReferenceInput>

      <ReferenceInput source="roomId" reference="rooms">
        <SelectInput optionText="name" />
      </ReferenceInput>

      <ReferenceArrayInput source="speakers" reference="speakers">
        <SelectArrayInput optionText="name" />
      </ReferenceArrayInput>
    </SimpleForm>
  </Create>
);