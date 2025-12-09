import { CanDeactivateFn } from '@angular/router';

export interface CanComponentDeactivate {
  canDeactivate: () => boolean;
}

export const pendingChangesGuard: CanDeactivateFn<CanComponentDeactivate> = (component) => {
  if (component.canDeactivate && !component.canDeactivate()) {
    return window.confirm(
      'Vous avez des modifications non sauvegardées. Voulez-vous vraiment quitter cette page ?'
    );
  }
  return true;
};

// Export alias for easier use
export const canDeactivateGuard = pendingChangesGuard;