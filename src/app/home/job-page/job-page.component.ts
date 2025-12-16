import { Component, inject } from "@angular/core";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { JobsService } from "../jobs.service";
import { JobPageContentComponent } from "./job-page-content/job-page-content.component";
import { JobPageHeaderComponent } from "./job-page-header/job-page-header.component";

@Component({
  selector: 'app-job-page',
  standalone: true,
  imports: [RouterLink, JobPageContentComponent, JobPageHeaderComponent],
  templateUrl: './job-page.component.html'
})
export class JobPageComponent{
  private jobId?: number;

  private jobsService = inject(JobsService);
  private route = inject(ActivatedRoute);
  protected jobData = this.jobsService.jobData;

  constructor() {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      if (idParam) {
        this.jobId = +idParam;
        this.jobsService.loadJobData(this.jobId);
      }
    });
  }
}
