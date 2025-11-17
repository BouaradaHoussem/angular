import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { ColorBoxComponent } from './color-box/color-box.component';
import { BusinessCardComponent } from './business-card/business-card.component';
import { TtcComponent } from './ttc/ttc.component';
import { CvComponent } from './cv/cv.component';
import { CvListComponent } from './cv/cv-list/cv-list.component';
import { CvItemComponent } from './cv/cv-item/cv-item.component';
import { CvDetailComponent } from './cv/cv-detail/cv-detail.component';

@NgModule({
  declarations: [
    App,
    ColorBoxComponent,
    BusinessCardComponent,
    TtcComponent,
    CvComponent,
    CvListComponent,
    CvItemComponent,
    CvDetailComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
