import { Component, computed, EventEmitter, inject, Input, Output, Signal } from "@angular/core";
import { JobListConstant } from "../../../model/job-list-constant.type";
import { NgIf } from "@angular/common";
import { JobsService } from "../../jobs.service";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-jobs-description',
  standalone: true,
  imports: [NgIf, RouterLink],
  templateUrl: './jobs-description.component.html'
})
export class JobsDescriptionComponent{
  @Input()
  job!: JobListConstant;

  @Output()
  addFavorite: EventEmitter<JobListConstant>;

  @Output()
  removeFavorite: EventEmitter<JobListConstant>;

  private jobsService = inject(JobsService);

  constructor(){
    this.addFavorite = new EventEmitter<JobListConstant>();
    this.removeFavorite = new EventEmitter<JobListConstant>();
  }

  public readonly isFavoriteSignal: Signal<boolean> = computed(() =>
    this.jobsService.isJobFavorite(this.job?.id)
  );

  protected addFavorites(job: JobListConstant): void {
    this.addFavorite.emit(job);
  }

  protected removeFavorites(job: JobListConstant): void {
    this.removeFavorite.emit(job);
  }

}
