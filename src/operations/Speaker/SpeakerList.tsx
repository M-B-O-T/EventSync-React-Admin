import {List, Datagrid, TextField, DeleteButton, useRecordContext,} from "react-admin";

const AvatarField = ({}: { label?: string }) => {
  const record = useRecordContext();
  if (!record?.photoUrl) return null;

  return (
    <img
      src={record.photoUrl}
      alt="photo"
      style={{
        width: 50,
        height: 50,
        borderRadius: "50%",
        objectFit: "cover",
      }}
    />
  );
};

export const SpeakerList = () => (
  <List>
    <Datagrid rowClick="edit">
      <TextField source="id" />
      <TextField source="name" label="Nom" />
      <TextField source="bio" label="Biographie" />

      <AvatarField label="Photo"/>

      <DeleteButton />
    </Datagrid>
  </List>
);