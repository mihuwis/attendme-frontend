<template>
  <main class="layout app">
    <header class="header">
      <nav class="nav">
        <router-link to="/home">Home</router-link>
        <router-link to="/teacher/dashboard">Wykładowca</router-link>
        <router-link to="/student/dashboard">Student</router-link>
        <router-link to="/scanner">Skaner</router-link>
        <router-link to="/profile">Profil</router-link>
      </nav>
    </header>

    <section class="content">
      <router-view />
    </section>
  </main>
</template>
