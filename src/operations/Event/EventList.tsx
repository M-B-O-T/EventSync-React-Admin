import { List, Datagrid, TextField, DeleteButton, DateField, ImageField } from "react-admin";

export const EventList = () => (
  <List>
    <Datagrid rowClick="edit">
      <TextField source="id" />
      <TextField source="title" label="Titre" />
      <TextField source="location" label="Emplacement" />
      <DateField source="startDate" label="Date de début" />
      <DateField source="endDate" label="Date de fin" />
      <ImageField source="imageUrl" label="Image" />
      <DeleteButton />
    </Datagrid>
  </List>
);