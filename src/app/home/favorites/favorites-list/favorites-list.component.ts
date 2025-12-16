import { CommonModule } from "@angular/common";
import { Component, computed, inject, Signal } from "@angular/core";
import { FavoritesDetailsComponent } from "../favorites-details/favorites-details.component";
import { JobsService } from "../../jobs.service";


@Component({
  selector: 'app-favorites-list',
  standalone: true,
  imports: [CommonModule, FavoritesDetailsComponent],
  templateUrl: './favorites-list.component.html'
})
export class FavoritesListComponent{

  private jobsService = inject(JobsService);

  protected allFavorites = this.jobsService.allFavoriteJobsList;

  constructor(){}

  public readonly isFavoriteListEmpty: Signal<boolean> = computed(() =>
    this.jobsService.isFavoriteListEmpty()
  );

}
