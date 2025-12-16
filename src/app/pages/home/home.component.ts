import { Component } from '@angular/core';
import { BrowseRangeComponent } from "../browse-range/browse-range.component";
import { OurProductsComponent } from "../our-products/our-products.component";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [BrowseRangeComponent, OurProductsComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
