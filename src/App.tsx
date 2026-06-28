import { Admin, Resource } from "react-admin";
import { darkTheme } from "./theme";
import { Layout } from "./Layout";

import { EventList } from "./operations/Event/EventList";
import { EventCreate } from "./operations/Event/EventCreate";
import { EventEdit } from "./operations/Event/EventEdit";

import { SessionList } from "./operations/Session/SessionList";
import { SessionCreate } from "./operations/Session/SessionCreate";
import { SessionEdit } from "./operations/Session/SessionEdit";

import { SpeakerList } from "./operations/Speaker/SpeakerList";
import { SpeakerCreate } from "./operations/Speaker/SpeakerCreate";
import { SpeakerEdit } from "./operations/Speaker/SpeakerEdit";

import { RoomList } from "./operations/Room/RoomList";
import { RoomCreate } from "./operations/Room/RoomCreate";
import { RoomEdit } from "./operations/Room/RoomEdit";

import { QuestionList } from "./operations/Question/QuestionList";

import { dataProvider } from "./dataProvider";
import { authProvider } from "./authProvider";
import { CustomLoginPage } from "./LoginPage";
import Dashboard from "./Dashboard";

export const App = () => (
  <Admin
    dataProvider={dataProvider}
    authProvider={authProvider}
    loginPage={CustomLoginPage}
    theme={darkTheme}
    layout={Layout}
    title="EventSync Admin"
    dashboard={Dashboard}
  >
    <Resource name="events"    list={EventList}    create={EventCreate}  edit={EventEdit} />
    <Resource name="sessions"  list={SessionList}  create={SessionCreate} edit={SessionEdit} />
    <Resource name="speakers"  list={SpeakerList}  create={SpeakerCreate} edit={SpeakerEdit} />
    <Resource name="rooms"     list={RoomList}     create={RoomCreate}   edit={RoomEdit} />
    <Resource name="questions" list={QuestionList} />
  </Admin>
);