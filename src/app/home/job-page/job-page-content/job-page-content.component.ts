import { NgIf } from "@angular/common";
import { Component, Input } from "@angular/core";
import { JobValue } from "../../../model/job-value.interface";

@Component({
  selector: 'app-job-page-content',
  standalone: true,
  imports: [NgIf],
  templateUrl: './job-page-content.component.html'
})
export class JobPageContentComponent{
  @Input()
  jobData?: JobValue;

}
