import { createMemoryHistory, createRouter, RouteRecordRaw } from "vue-router";
import LoginVue from '../views/Auth/LoginView.vue'; 

const routes: Array<RouteRecordRaw> = [ 
    { path: '/', component: LoginVue}, 
]; 

export const router = createRouter({ 
    history: createMemoryHistory(), 
    routes
});