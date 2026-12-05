export interface Server {
  name: string;
  status: "online" | "offline";
}

export interface StatusResponse {
  servers: Server[];
}
