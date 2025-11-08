import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Registration } from './registration/registration';
import { Notfound } from './notfound/notfound';
import { MainComponent } from './main-component/main-component';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { About } from './about/about';
import { usersComponent } from './users/users';
import { userDetailComponent } from './user-detail/user-detail';
 
 
export const routes: Routes = [
      {path: '', redirectTo: '/main-component', pathMatch: 'full' },
      {path: 'main-component', title:"main page", component: MainComponent },
      { path: 'login/:userId', title:"login page", component: Login },
      {path: 'registration', title:"registration page", component: Registration },
    // {path:"**", title:"not found page", component: Notfound },
 
    {path: 'home', title:"home page", component: Home },
    {path: 'about', title:"about page", component: About },
    {path: 'contact', title:"contact page", component: Contact },
 
     { path: 'users', component: usersComponent },
     { path: 'posts/:id', component: userDetailComponent },
];