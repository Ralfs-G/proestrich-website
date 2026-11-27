<?php if (!defined('PRO_ESTRICH')) { die('Direct access not allowed'); } ?>

<style>
    /* Nomaina krāsu galvenajam virsrakstam un sauklim ("Jūsu grīdas mūsu kaislība") */
    .Virsraksti h1, 
    .Virsraksti p {
        color: #24244d !important;
    }

    /* Nomaina krāsu navigācijas izvēlnes linkiem (Sākums, Pakalpojumi, utt.) */
    .main-header-container nav a {
        color: #24244d !important;
        text-shadow: none !important;
    }
</style>


<style>
  @media (max-width: 768px) {
    body {
      padding-top: 140px !important; /* Šis nostums saturu uz leju tikai telefonos */
    }
  }
</style>

<main class="pakalpojumi">
    <h1 class="page-title" data-key="servicesPageTitle">Mūsu pakalpojumi</h1>
    <p class="page-subtitle" data-key="servicesPageSubtitle">Piedāvājam kvalitatīvus grīdu un betona darbus gan privātpersonām, gan uzņēmumiem.</p>

    <div class="services-grid">
        <div class="service-card">
            <h2 data-key="service1Title">Cementa grīda</h2>
            <p data-key="service1Desc">Klasiska cementa estricha ieklāšana ar augstu precizitāti. Piemērota dzīvojamām un komerctelpām.</p>
        </div>
        <div class="service-card">
            <h2 data-key="service2Title">Slīpā grīda</h2>
            <p data-key="service2Desc">Slīpo grīdu izbūve dušām, terasēm un tehniskām telpām, nodrošinot pareizu ūdens noteci.</p>
        </div>
        <div class="service-card">
            <h2 data-key="service3Title">Redzamā grīda</h2>
            <p data-key="service3Desc">Estētiskas un izturīgas redzamās betona grīdas moderniem interjeriem.</p>
        </div>
        <div class="service-card">
            <h2 data-key="service4Title">Betona darbi & pamati</h2>
            <p data-key="service4Desc">Dažāda veida betona darbi, pamatu izbūve un sagatavošana turpmākajiem darbiem.</p>
        </div>
    </div>
</main>