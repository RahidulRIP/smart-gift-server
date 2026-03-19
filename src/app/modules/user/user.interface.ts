export type TUser = {
  name: string;
  email: string;
  password: string;
  role: "USER" | "ADMIN";
  isDeleted?: boolean;
  status: "IN-PROGRESS" | "BLOCKED";
};
