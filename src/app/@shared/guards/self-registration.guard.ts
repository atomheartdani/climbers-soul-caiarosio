import { inject, Service } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, RouterStateSnapshot } from '@angular/router';
import { CredentialsService } from '@app/@shared/services/credentials.service';

@Service()
export class SelfRegistrationGuard implements CanActivate {
  private credentialsService = inject(CredentialsService);

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    if (this.credentialsService.isAuthenticated()) {
      return false;
    }
    return true;
  }
}
