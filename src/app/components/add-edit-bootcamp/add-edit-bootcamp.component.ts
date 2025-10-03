import {
  Component,
  effect,
  inject,
  input,
  OnChanges,
  OnInit,
  output,
  SimpleChanges,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { ResponseModel } from '../../models/response.model';

@Component({
  selector: 'app-add-edit-bootcamp',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './add-edit-bootcamp.component.html',
  styleUrl: './add-edit-bootcamp.component.scss',
})
export class AddEditBootcampComponent implements OnChanges {
  private fb = inject(FormBuilder);
  private apiService = inject(ApiService);
  bootcampForm!: FormGroup;

  user = input<any>();
  selectedBootcamp = input<any>();
  onSaveSuccess = output();
  isEdit: boolean = false;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedBootcamp']) {
      const bootcamp = this.selectedBootcamp();
      this.isEdit = !!bootcamp;
      this.initForm(bootcamp);
    }
  }

  private initForm(bootcamp?: any): void {
    this.bootcampForm = this.fb.group({
      name: [bootcamp?.name || '', [Validators.required]],
      description: [bootcamp?.description || '', [Validators.required]],
      website: [bootcamp?.website || '', [Validators.required]],
      phone: [bootcamp?.phone || '', [Validators.required]],
      email: [bootcamp?.email || '', [Validators.required]],
      address: [bootcamp?.address || '', [Validators.required]],
      careers: [bootcamp?.careers || '', Validators.required],
      housing: [bootcamp?.housing || false],
      jobAssistance: [bootcamp?.jobAssistance || false],
      jobGuarantee: [bootcamp?.jobGuarantee || false],
      acceptGi: [bootcamp?.acceptGi || false],
    });
  }

  reset(): void {
    this.bootcampForm.reset();
    this.isEdit = false;
  }

  save(): void {
    if (this.bootcampForm.invalid) {
      return;
    }

    const careers =
      typeof this.bootcampForm.value.careers === 'string'
        ? this.bootcampForm.value.careers
            .split(',')
            .map((item: any) => item.trim())
            .filter((item: any) => item.length > 0)
        : this.bootcampForm.value.careers;

    const camp = {
      ...this.bootcampForm.value,
      averageCost: 0,
      averageRating: 1,
      user: this.user()._id,
      careers,
    };

    !this.isEdit ? this.saveBootcamp(camp) : this.updateBootcamp(camp);
  }

  private saveBootcamp(camp: any) {
    this.apiService.saveBootcamp(camp).subscribe({
      next: (response: ResponseModel) => {
        if (response.success) {
          this.onSaveSuccess.emit();
        }
      },
      error: (error) => {
        console.log('🚀 ~ AddEditBootcampComponent ~ save ~ error:', error);
      },
    });
  }

  private updateBootcamp(camp: any) {
    this.apiService
      .updateBootcamp(camp, this.selectedBootcamp()._id)
      .subscribe({
        next: (response: ResponseModel) => {
          if (response.success) {
            this.onSaveSuccess.emit();
          }
        },
        error: (error) => {
          console.log('🚀 ~ AddEditBootcampComponent ~ save ~ error:', error);
        },
      });
  }
}
