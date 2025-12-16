import { Component, inject} from "@angular/core";
import { JobsDescriptionComponent } from "./jobs-description/jobs-description.component";
import { CommonModule } from "@angular/common";
import { JobListConstant } from "../../model/job-list-constant.type";
import { JobsService } from "../jobs.service";


@Component({
  selector: 'app-jobs-list',
  standalone: true,
  imports: [CommonModule, JobsDescriptionComponent],
  templateUrl: './jobs-list.component.html'
})
export class JobsListComponent{

  private jobsService = inject(JobsService);

  protected allJobs = this.jobsService.allJobsList;

  public addFavorites(event: JobListConstant) {
    this.jobsService.addFavoriteJob(event);
  }

  public removeFavorites(event: JobListConstant) {
    this.jobsService.removeFavoriteJob(event);
  }
}
