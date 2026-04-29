import { createRouter, createWebHashHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import ExplorerView from '../views/ExplorerView.vue';
import TransactionView from '../views/TransactionView.vue';

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/explorer/:category?',
      name: 'explorer',
      component: ExplorerView,
      props: true
    },
    {
      path: '/tx/:txid',
      name: 'transaction',
      component: TransactionView,
      props: true
    },
    // Fallback pour rediriger vers l'accueil si la route n'est pas trouvée
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ]
});

export default router;
