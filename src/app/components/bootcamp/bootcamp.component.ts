import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, ViewChild, viewChild } from '@angular/core';
import { TableModule } from 'primeng/table';
import { ApiService } from '../../services/api.service';
import { UserService } from '../../services/user.service';
import { filter, switchMap, take, tap } from 'rxjs';
import { SidebarModule } from 'primeng/sidebar';
import { AddEditBootcampComponent } from '../add-edit-bootcamp/add-edit-bootcamp.component';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-bootcamp',
  standalone: true,
  imports: [
    TableModule,
    CommonModule,
    SidebarModule,
    AddEditBootcampComponent,
    ConfirmDialogModule,
    ToastModule,
  ],
  providers: [ConfirmationService, MessageService],
  templateUrl: './bootcamp.component.html',
  styleUrl: './bootcamp.component.scss',
})
export class BootcampComponent implements OnInit {
  @ViewChild('bootcampForm') bootcampFormComponent!: AddEditBootcampComponent;
  private apiService = inject(ApiService);
  private userService = inject(UserService);
  private confirmationService = inject(ConfirmationService);
  private messageService = inject(MessageService);

  cols = [
    { field: 'name', header: 'Title' },
    { field: 'courses', header: 'Courses' },
    { field: 'averageCost', header: 'Cost' },
    { field: 'jobGuarantee', header: 'Job Guarantee' },
  ];

  bootcamps!: any[];
  user!: any;
  sidebarVisible: any;
  selectedBootcamp: any = null;

  ngOnInit(): void {
    this.userService.currentUser$
      .pipe(
        filter((user) => !!user), // wait for user to be non-null
        take(1), // only the first emission
        tap((user) => (this.user = user)),
        switchMap(() => this.apiService.getBootcamps())
      )
      .subscribe({
        next: (res) => (this.bootcamps = res?.data),
        error: (err) => console.error('🚀 ~ BootcampComponent ~ error:', err),
      });
  }

  getCourseTitles(courses: any[]): string {
    return courses?.map((c) => c.title).join(', ');
  }

  addBootcamp(): void {
    this.sidebarVisible = true;
  }

  onPanelHide(): void {
    this.sidebarVisible = false;
    this.selectedBootcamp = null;
    this.bootcampFormComponent.reset();
  }

  onSaveSuccessHandler(): void {
    this.onPanelHide();
    this.apiService.getBootcamps().subscribe({
      next: (res) => (this.bootcamps = res?.data),
      error: (err) => console.error('🚀 ~ BootcampComponent ~ error:', err),
    });
  }

  onEdit(camp: any): void {
    this.selectedBootcamp = camp;
    this.sidebarVisible = true;
  }

  onDelete(event: Event, camp: any): void {
    this.confirmationService.confirm({
      target: event.target as EventTarget,
      message: 'Are you sure that you want to proceed?',
      header: 'Confirmation',
      icon: 'pi pi-exclamation-triangle',
      rejectButtonStyleClass: 'p-button-text',
      accept: () => {
        this.apiService.deleteBootcamp(camp._id).subscribe({
          next: (res) => {
            if (res.success) {
              this.messageService.add({
                severity: 'info',
                summary: 'Confirmed',
                detail: 'Bootcamp deleted!!!',
                life: 3000
              });
              this.onSaveSuccessHandler()
            }
          },
          error: (err) => console.error(err),
        });
      },
    });
  }
}
