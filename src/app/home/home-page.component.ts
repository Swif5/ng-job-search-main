import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { ActivatedRoute, RouterModule, RouterOutlet } from "@angular/router";

interface Tab {
  path: string;
  label: string;
}

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [RouterOutlet, RouterModule, CommonModule],
  templateUrl: './home-page.component.html'
})
export class HomePageComponent implements OnInit {

  public tabs: Tab[] = [];

    constructor(private route: ActivatedRoute) {}

    ngOnInit() {
      this.tabs = this.route.routeConfig?.children
        ?.filter(child => child.data?.['label'])
        .map(child => ({
          path: child.path!,
          label: child.data!['label']
        })) ?? [];
    }
}
