import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './home/home.component';
import { ComponentOneComponent } from './component-one/component-one.component';
import { ComponentTwoComponent } from './component-two/component-two.component';
import { LoggerPipe } from './logger.pipe';
import { ButtonComponent } from './button/button.component';
import { PlaygroundComponent } from './playground/playground.component';
import { PersonComponent } from './person/person.component';
import { FullNamePipe } from './full-name.pipe';
import { SiblingComponent } from './sibling/sibling.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    ComponentOneComponent,
    ComponentTwoComponent,
    LoggerPipe,
    ButtonComponent,
    PlaygroundComponent,
    PersonComponent,
    FullNamePipe,
    SiblingComponent
  ],
  imports: [
    CommonModule,
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
