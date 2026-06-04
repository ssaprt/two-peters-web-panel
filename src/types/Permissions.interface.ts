export type UsersPermissions = {
  add: false | true;
  edit: false | true;
  delete: false | true;
};

export type TypePermissions = {
  users: UsersPermissions;
  wines: UsersPermissions;
  addresses: UsersPermissions;
  fairs: UsersPermissions;
  tours: UsersPermissions;
  video_pages: UsersPermissions;
};

export interface Permission {
  roleName: string;
  roleId: number;
  overPrivilegeNumbers: number[];
  overPrivilegeNames: string[];
  typePermissions: TypePermissions;
}
