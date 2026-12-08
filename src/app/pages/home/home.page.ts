import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonGrid,
  IonRow,
  IonCol,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonItem,
  IonInput,
  IonButton,
  IonSpinner,
  IonText,
} from '@ionic/angular';
import { WeatherService } from '../../services/weather';
import { WeatherResponse } from '../../models/weather.model';

interface Ubicacion {
  nombre: string;
  lat: number;
  lon: number;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonGrid,
    IonRow,
    IonCol,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonItem,
    IonInput,
    IonButton,
    IonSpinner,
    IonText,
  ],
})
export class HomePage implements OnInit {
  private weatherService = inject(WeatherService);
  private cdr = inject(ChangeDetectorRef);

  latitude: number = -2.9001;
  longitude: number = -79.0059;
  selectedCity: string = 'Cuenca';

  weatherData?: WeatherResponse;
  loading: boolean = false;
  errorMsg: string = '';

  ubicaciones: Ubicacion[] = [
    { nombre: 'Cuenca', lat: -2.9001, lon: -79.0059 },
    { nombre: 'Quito', lat: -0.1807, lon: -78.4678 },
    { nombre: 'Guayaquil', lat: -2.1894, lon: -79.8891 },
  ];

  ngOnInit() {
    this.consultarClima();
  }

  seleccionarUbicacion(ubi: Ubicacion) {
    this.latitude = ubi.lat;
    this.longitude = ubi.lon;
    this.selectedCity = ubi.nombre;
    this.consultarClima();
  }

  consultarManual() {
    this.selectedCity = 'Ubicación Personalizada';
    this.consultarClima();
  }

  consultarClima() {
    if (this.latitude == null || this.longitude == null) {
      this.errorMsg = 'Por favor ingresa latitud y longitud válidas.';
      return;
    }

    this.loading = true;
    this.errorMsg = '';

    this.weatherService.getWeather(this.latitude, this.longitude).subscribe({
      next: (data) => {
        this.weatherData = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.errorMsg = 'Error al obtener los datos de Open-Meteo.';
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }
}