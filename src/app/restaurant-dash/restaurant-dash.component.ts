import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { RestaurantDash } from './restaurant-dash.model';
import { ApiService } from '../shared/api.service';

@Component({
  selector: 'app-restaurant-dash',
  standalone: false,
  templateUrl: './restaurant-dash.component.html',
  styleUrl: './restaurant-dash.component.css',
})
export class RestaurantDashComponent implements OnInit {
  formValue!: FormGroup;
  restaurantModelObj: RestaurantDash = new RestaurantDash();
  allRestaurantData: any;
  restoID: any;
  showAdd!: boolean;
  showBtn!: boolean;

  constructor(private formBuilder: FormBuilder, private api: ApiService) {}

  ngOnInit(): void {
    this.formValue = this.formBuilder.group({
      name: [''],
      email: [''],
      mobile: [''],
      address: [''],
      services: [''],
    });
    this.getAllData();
  }

  clickAddResto() {
    this.formValue.reset();
    this.showAdd = true;
    this.showBtn = false;
  }

  addResto() {
    this.restaurantModelObj.name = this.formValue.value.name;
    this.restaurantModelObj.email = this.formValue.value.email;
    this.restaurantModelObj.mobile = this.formValue.value.mobile;
    this.restaurantModelObj.address = this.formValue.value.address;
    this.restaurantModelObj.services = this.formValue.value.services;

    this.api.postRestaurant(this.restaurantModelObj).subscribe(
      (res) => {
        // let ref = document.getElementById('clear');
        // ref?.click();
        this.formValue.reset();
        console.log(res);
        this.getAllData();
        alert('Restaurant Recods Added Successfully');
      },
      (err) => {
        alert('An Error Occurs!!! ' + err);
      }
    );
  }

  updateResto() {
    this.restaurantModelObj.name = this.formValue.value.name;
    this.restaurantModelObj.email = this.formValue.value.email;
    this.restaurantModelObj.mobile = this.formValue.value.mobile;
    this.restaurantModelObj.address = this.formValue.value.address;
    this.restaurantModelObj.services = this.formValue.value.services;

    this.api
      .updateRestaurant(this.restaurantModelObj, this.restaurantModelObj.id)
      .subscribe(
        (res) => {
          console.log(res);
          // let ref = document.getElementById('clear');
          // ref?.click();
          this.formValue.reset();

          this.getAllData();
          alert('Restaurant Recods updated Successfully');
        },
        (err) => {
          alert('An Error Occurs!!! ' + err);
        }
      );
  }

  getAllData() {
    this.api.getRestaurants().subscribe(
      (res) => {
        this.allRestaurantData = res;
      },
      (err) => {
        alert('An Error Occurs!!! ' + err);
      }
    );
  }

  deleteResto(data: any) {
    return this.api.deleteRestaurant(data.id).subscribe(
      (res) => {
        this.getAllData();
        alert('Restaurant Recods Deleted Successfully');
      },
      (err) => {
        alert('An Error Occurs!!! ' + err);
      }
    );
  }

  onEditResto(data: any) {
    this.showAdd = false;
    this.showBtn = true;
    this.restaurantModelObj.id = data.id;
    this.formValue.controls['name'].setValue(data.name);
    this.formValue.controls['email'].setValue(data.email);
    this.formValue.controls['mobile'].setValue(data.mobile);
    this.formValue.controls['address'].setValue(data.address);
    this.formValue.controls['services'].setValue(data.services);
  }

  submit() {
    console.log(this.formValue.value);
  }
}
