import { List, Datagrid, TextField, DeleteButton } from "react-admin";

export const RoomList = () => (
  <List>
    <Datagrid rowClick="edit">
      <TextField source="id" />
      <TextField source="name" label="Nom" />
      <DeleteButton />
    </Datagrid>
  </List>
);