import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from './auth/auth';

export const sellerAuthGuard: CanActivateFn = () => {
  const auth = inject(Auth);
  const router = inject(Router);
  if (auth.isLoggedIn) {
    return true;
  }
  router.navigate(['/seller-auth']);
  return false;
};
