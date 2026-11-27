<?php if (!defined('PRO_ESTRICH')) { die('Direct access not allowed'); } ?>

<section id="Thumbnail">
</section>

<div class="pamatteksts">

<section id="pakalpojumi">
  <h2 data-key="servicesTitle">Mūsu pakalpojumi</h2>
  <ul>
    <li data-key="service1">Cementa grīda</li>
    <li data-key="service2">Slīpā grīda</li>
    <li data-key="service3">Redzamā grīda</li>
    <li data-key="service4">Betona darbi • Pamatnes</li>
  </ul>

   <!-- Preview bilde -->
  <div class="darbi-preview" id="openGallery">
    <img src="<?= BASE_URL ?>assets/images/kursaDarbam6.jpeg" alt="Paveiktie darbi">
    <div class="overlay" data-key="overlay1">Apskatīt paveiktos darbus</div>
  </div>
</section>

<!-- POPUP -->
<div class="modal" id="galleryModal">
  <div class="modal-content">
    <span class="close">&times;</span>
    <div class="gallery">
      <img src="<?= BASE_URL ?>assets/images/kursaDarbam1.jpeg">
      <img src="<?= BASE_URL ?>assets/images/kursaDarbam4.jpeg">
      <img src="<?= BASE_URL ?>assets/images/kursaDarbam2.jpeg">
      <img src="<?= BASE_URL ?>assets/images/kursaDarbam5.jpeg">
      <img src="<?= BASE_URL ?>assets/images/kursaDarbam3.jpeg">
      <img src="<?= BASE_URL ?>assets/images/kursaDarbam.jpeg">
      <img src="<?= BASE_URL ?>assets/images/kursaDarbam7.jpeg">
      <img src="<?= BASE_URL ?>assets/images/kursaDarbam8.jpeg">
      <img src="<?= BASE_URL ?>assets/images/kursaDarbam9.jpeg">
      <img src="<?= BASE_URL ?>assets/images/kursaDarbam10.jpeg">
      <img src="<?= BASE_URL ?>assets/images/kursaDarbam11.jpeg">
      <img src="<?= BASE_URL ?>assets/images/kursaDarbam12.jpeg">
    </div>
  </div>
</div>

<section id="apraksts">
  <h2 data-key="aprakstaTitle">Par mums</h2>
  <ul>
    <li data-key="service5">PRO ESTRICH nodrošina grīdu un betona darbu risinājumus ar
uzsvaru uz kvalitāti un precizitāti.</li>
    <li data-key="service6">Uzņēmums dibināts 2022. gadā, balstoties uz ilggadēju pieredzi betona un estriha grīdu izbūves nozarē, kas nodrošina profesionālu pieeju katram projektam.</li>
    <li data-key="service7">PRO ESTRICH specializējas betona un estriha grīdu izbūvē privātajos un komerciālajos objektos, nodrošinot stabilus un ilgmūžīgus risinājumus.</li>
    <li data-key="service8">Strādājam ar atbildīgu pieeju, kvalitatīviem materiāliem un skaidru darba procesu, garantējot uzticamu rezultātu katrā projektā.</li>
  </ul>
</section>

<section id="calculator">
  <h2 data-key="calculatorTitle">Cenu kalkulators</h2>

  <label>
    <span data-key="areaLabel">Platība (m²):</span>
    <input type="number" id="area" min="0" max="1000000" inputmode="decimal">
    <span id="area-error" class="calc-error-message"></span>
  </label>

  <label>
    <span data-key="thicknessLabel">Biezums (cm):</span>
    <input type="number" id="thickness" min="0" max="1000000" inputmode="decimal">
    <span id="thickness-error" class="calc-error-message"></span>
  </label>

  <button data-key="calculateBtn">Aprēķināt</button>

  <p id="result" data-key="resultText">Rezultāts</p>
  <div data-key="calcNote" style="font-size: 0.9em; color: white; text-align: center;">
    Cena ietver tikai darbu.<br/>Materiāli, transports un papildu izmaksas tiek aprēķinātas individuāli atkarībā no objekta.
  </div>

<div class="scene">
    <div class="block">
        <div class="area"></div>
        <div class="thickness"></div>
        <div class="side"></div>
    </div>
</div>

</section>

</div>

<section id="reviews">
  <h2 data-key="reviewsTitle">Atsauksmes</h2>
  <div class="reviews-carousel">
    <div id="reviews-container"></div>
  </div>
</section>

<section id="kontakti">

  <h2 data-key="contactTitle">Sazinies ar mums</h2>

   <div class="contact-container">
    <div class="contact-info">
      <p>
        <span data-key="email">📧 E-pasts:</span>
        vilnisgruzins1@gmail.com
      </p>
      <p>
        <span data-key="phone">📞 Telefons:</span>
        <a class="Numberbtn" href="https://wa.me/4915203643285" target="_blank">
          0152 03643285
        </a>
      </p>
    </div>
    <div class="contact-form-wrapper">
      <form id="contact-form" action="/api/contact" method="POST">
          <input type="text" name="name" data-placeholder-key="contactNamePlaceholder" placeholder="Tavs vārds" required>
          <input type="email" name="email" data-placeholder-key="contactEmailPlaceholder" placeholder="Tavs e-pasts" required>
          <textarea name="message" data-placeholder-key="contactMessagePlaceholder" placeholder="Ziņa" required maxlength="250"></textarea>
          <button type="submit" data-key="emailbtn">Sūtīt</button>
      </form>
      <?php
      $cStatus = $_GET['contact_status'] ?? '';
      $cStatusKey = ($cStatus === 'success') ? 'contactSuccess' : (($cStatus === 'error') ? 'contactError' : '');
      ?>
      <p id="status" <?php if($cStatusKey) echo "data-key='$cStatusKey'"; ?> 
         style="color: <?= ($cStatus === 'success') ? '#f2c200' : '#ff4d4d' ?>;"></p>
    </div>
  </div>

  <!-- google maps -->
<div class="adrese">
  <iframe 
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d81244.57975339745!2d6.435380994657088!3d50.4803315213321!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47bf751020023d25%3A0x1cb14167ca228983!2sPRO%20ESTRICH!5e0!3m2!1slv!2slv!4v1767873803999!5m2!1slv!2slv"
  allowfullscreen="" 
  loading="lazy" 
  referrerpolicy="no-referrer-when-downgrade">
  </iframe>
</div>

</section>