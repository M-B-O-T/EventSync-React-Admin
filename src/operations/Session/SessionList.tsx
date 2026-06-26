import {List, Datagrid, TextField, DeleteButton, DateField} from "react-admin";

export const SessionList = () => (
  <List>
    <Datagrid rowClick="edit">
      <TextField source="id" />
      <TextField source="title" label="Titre" />
      <TextField source="description" label="Description" />
      <DateField source="startTime" showTime label="Date de début" />
      <DateField source="endTime" showTime label="Date de fin" />

      <TextField source="event.title" label="Événement" />
      <TextField source="room.name" label="Salle" />

      <DeleteButton />
    </Datagrid>
  </List>
);