import { Component } from '@angular/core';
import { Istd } from './shared/models/student';
import { Employee } from './shared/models/Employee';
import { Iprod } from './shared/models/Products';



@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Angular';
 
  skills: Array<string> = ['HTML', 'CSS', 'JS', 'Angular', 'TypeScript'];

  hobbies : Array<string> = ['Cricket', 'Chess', 'Badminton', 'Playing', 'Studying'];

  menuItems : Array<string> = ['Home', 'About', 'Services', 'Contact'];

  fruits : Array<string> = ['Apple', 'Banana', 'Mango', 'Orange'];

  Course : Array<string> = ['java', 'css', 'ts', 'html', 'wt'];

  Cities : Array<string> = ['bidar', 'bengaluru', 'pune', 'hydrabad', 'mubai']

  Tools : Array<string> =['Git', 'gitHub', 'vs code', 'postman', 'Docker']

  stdArr : Array<Istd> =[
    {
       fname: 'shreya',
       lname: 'biradar',
       email: 'shreya@gmail.com',
       contact: 1234567890,
       stdId: '123'
    },
    {
       fname: 'may',
       lname: 'Doe',
       email: 'may@gmail.com',
       contact: 1234567890,
       stdId: '124'
    },
    {
       fname: 'june',
       lname: 'Doe',
       email: 'june@gmail.com',
       contact: 1234567890,
       stdId: '125'
    },
    {
       fname: 'july',
       lname: 'Doe',
       email: 'july@gmail.com',
       contact: 1234567890,
       stdId: '126'
    }
  ]
student:Array<Istd>= [];

employee:Employee[]=[
   { id: 1,
     name: 'Usha',
      department: 'IT', 
      salary: 30000 
    },
  
  { 
    id: 2, 
    name: 'Ravi', 
    department: 'HR', 
    salary: 25000 },

  { 
    id: 3,
     name: 'Anita', 
     department: 'Finance',
      salary: 40000 
    },

  {
     id: 4,
      name: 'Kiran',
       department: 'Admin', 
       salary: 28000
       }
];
prodArr: Array<Iprod> = [
  {
    id: 1,
    name: 'Laptop',
    category: 'Electronics',
    price: 80000
  },
  {
    id: 2,
    name: 'Mobile',
    category: 'Electronics',
    price: 65000
  },
  {
    id: 3,
    name: 'Headphone',
    category: 'Accessories',
    price: 3000
  },
  {
    id: 4,
    name: 'Keyboard',
    category: 'Accessories',
    price: 2000
  },
  {
    id: 5,
    name: 'Mouse',
    category: 'Accessories',
    price: 500
  }
];

}




