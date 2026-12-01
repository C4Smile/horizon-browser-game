/**
 * Mirrors the server's `LoggedUserDto` (`src/auth/dto/logged-user.dto.ts`).
 * `email` is filled in client side right after signing in.
 *
 * Lives in `shared/lib` because the base api clients need the token to sign
 * every request, and `shared/` cannot reach into a feature.
 */
export interface LoggedUserDto {
  user: {
    id: number;
    horizonUserId: number;
    email?: string;
  };
  token: string;
}

/** The error shape every failing endpoint answers with. */
export interface HttpErrorDto {
  status: number;
  message: string;
}
