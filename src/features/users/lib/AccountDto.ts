import { HttpErrorDto, LoggedUserDto } from "lib";

import { HorizonUserDto } from "./HorizonUserDto";

/** What the auth endpoints answer with once the status is folded in. */
export interface AuthResultDto extends Partial<LoggedUserDto> {
  status: number;
  error: HttpErrorDto | null;
}

/** The logged account kept by the `AccountProvider`. */
export interface AccountDto extends Partial<LoggedUserDto> {
  horizonUser?: HorizonUserDto;
}
