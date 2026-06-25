import { DataProvider, RaRecord, GetListParams, GetOneParams, CreateParams, UpdateParams, DeleteParams, DeleteResult, GetManyParams,GetManyReferenceParams,
} from "react-admin";

const API = "http://localhost:3000/api";

const http = async (url: string, options?: RequestInit) => {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API}/${url}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...options?.headers,
    },
  });

  const json = await res.json();
  if (!res.ok) {
    throw new Error(json.error || "API Error");
  }

  return { json, headers: res.headers };
};

export const dataProvider: DataProvider = {

  getList: async (resource: string, _params: GetListParams) => {
    const { json } = await http(`${resource}`);
    return {
      data: json,
      total: json.length,
    };
  },

  getOne: async (resource: string, params: GetOneParams) => {
    const { json } = await http(`${resource}/${params.id}`);
    return { data: json };
  },

  getMany: async (resource: string, params: GetManyParams) => {
    const results = await Promise.all(
      params.ids.map((id) => http(`${resource}/${id}`))
    );
    return { data: results.map((r) => r.json) };
  },

  getManyReference: async (resource: string, params: GetManyReferenceParams) => {
    const { json } = await http(`${resource}?${params.target}=${params.id}`);
    return {
      data: json,
      total: json.length,
    };
  },

  create: async (resource: string, params: CreateParams) => {
    const { json } = await http(`${resource}`, {
      method: "POST",
      body: JSON.stringify(params.data),
    });
    return { data: json };
  },

  update: async (resource: string, params: UpdateParams) => {
    const { json } = await http(`${resource}/${params.id}`, {
      method: "PUT",
      body: JSON.stringify(params.data),
    });
    return { data: json };
  },

  delete: async <RecordType extends RaRecord = any>(
    resource: string,
    params: DeleteParams<RecordType>
  ): Promise<DeleteResult<RecordType>> => {
    const { json } = await http(`${resource}/${params.id}`, {
      method: "DELETE",
    });
    return { data: json as RecordType };
  },

  updateMany: async (resource: string, params) => {
    await Promise.all(
      params.ids.map((id) =>
        http(`${resource}/${id}`, {
          method: "PUT",
          body: JSON.stringify(params.data),
        })
      )
    );
    return { data: params.ids };
  },

  deleteMany: async (resource: string, params) => {
    await Promise.all(
      params.ids.map((id) =>
        http(`${resource}/${id}`, { method: "DELETE" })
      )
    );
    return { data: params.ids };
  },
};