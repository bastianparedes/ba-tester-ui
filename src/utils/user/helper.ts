import type { TypeUser } from '@ba-tester/types/user';

export type TypeFullUser =
  | {
      isLogedIn: true;
      data: TypeUser;
      permissions: string[];
    }
  | {
      isLogedIn: false;
      data: null;
      permissions: string[];
    };
