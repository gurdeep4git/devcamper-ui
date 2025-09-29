import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { LoaderService } from '../services/loader.service';
import { finalize } from 'rxjs';

export const loaderInterceptor: HttpInterceptorFn = (req, next) => {
  const loaderService = inject(LoaderService);
  const skipUrls = ['/me'];
  
  if (skipUrls.some((i) => req.url.includes(i))) {
    return next(req); // skip loader
  } 
 
  loaderService.show();
  return next(req).pipe(finalize(() => loaderService.hide()));
  
};
