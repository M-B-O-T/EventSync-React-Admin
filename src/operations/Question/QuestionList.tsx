import {List, Datagrid, TextField, NumberField, DeleteButton, DateField, ReferenceField, FunctionField,} from "react-admin";

import Chip from "@mui/material/Chip";

export const QuestionList = () => (
  <List>
    <Datagrid rowClick="edit">
      <TextField source="id" />
      <TextField source="content" label="Contenu" />

      <FunctionField
        source="author" label="Auteur"
        render={(record: any) => (
          <Chip
            label={record.author || "Anonyme"}
            size="small"
            color={record.author ? "primary" : "default"}
          />
        )}
      />

      <NumberField source="votes" label="Votes" />

      <ReferenceField source="sessionId" reference="sessions">
        <TextField source="title" label="Session" />
      </ReferenceField>

      <DateField source="createdAt" showTime label="Date de création" />

      <DeleteButton />
    </Datagrid>
  </List>
);