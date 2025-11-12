import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-search',
  imports: [RouterModule],
  templateUrl: './search.html',
  styleUrl: './search.css'
})
export class Search implements OnInit {
  ngOnInit(): void {
  }
  constructor(private router: Router) {}  
  doSearch(value: string): void {
    console.log(`Searching for: ${value}`);
    // Navigate to the search route with the value
    // This will trigger the ProductList component to display results based on the keyword
    this.router.navigateByUrl(`/search/${value}`);
}
}
