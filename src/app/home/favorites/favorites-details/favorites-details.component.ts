import { Component, Input} from "@angular/core";
import { RouterLink } from "@angular/router";
import { NgIf } from "@angular/common";
import { JobListConstant } from "../../../model/job-list-constant.type";

@Component({
  selector: 'app-favorites-details',
  standalone: true,
  imports:[RouterLink, NgIf],
  templateUrl: './favorites-details.component.html'
})
export class FavoritesDetailsComponent{
  @Input()
  favorite?: JobListConstant;

  constructor(){}


}
