import { NgIf } from "@angular/common";
import { Component, Input } from "@angular/core";
import { JobValue } from "../../../model/job-value.interface";

@Component({
  selector: 'app-job-page-header',
  standalone: true,
  imports: [NgIf],
  templateUrl: './job-page-header.component.html'
})
export class JobPageHeaderComponent{
    @Input()
    jobData?: JobValue;
}
