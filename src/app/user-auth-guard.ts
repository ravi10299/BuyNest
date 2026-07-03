import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserAuth } from './auth/user-auth';

export const userAuthGuard: CanActivateFn = () => {
  const auth = inject(UserAuth);
  const router = inject(Router);
  if (auth.isLoggedInclient) {
    return true;
  }
  router.navigate(['/user-auth']);
  return false;
};
