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

<section id="reviews">
  <form id="review-form" action="/api/reviews" method="POST">
    <h3 data-key="reviewsFormTitle">Atstāj atsauksmi!</h3>
    <input type="text" id="reviewName" name="name" data-placeholder-key="reviewsNamePlaceholder" placeholder="Vārds" required>
    <textarea id="reviewText" name="text" data-placeholder-key="reviewsTextPlaceholder" placeholder="Atsauksme" required maxlength="150"></textarea>
    <select id="reviewLang" name="language">
      <option value="lv">LV 🌍</option>
      <option value="en">EN 🌍</option>
      <option value="ru">RU 🌍</option>
      <option value="de">DE 🌍</option>
    </select>
    <div class="star-rating-container">
      <div class="stars-input">
        <span data-value="1">★</span><span data-value="2">★</span><span data-value="3">★</span><span data-value="4">★</span><span data-value="5">★</span>
      </div>
      <input type="hidden" name="rating" id="reviewRating" value="" required>
    </div>
    <button type="submit" data-key="reviewsSubmitBtn">Sūtīt</button>
    
    <?php
    $status = $_GET['review_status'] ?? '';
    $statusKey = ($status === 'success') ? 'reviewSuccess' : (($status !== '') ? 'reviewError' : '');
    ?>
    <p id="review-status" <?php if($statusKey) echo "data-key='$statusKey'"; ?> 
       style="color: <?= ($status === 'success') ? '#f2c200' : '#ff4d4d' ?>;"></p>
  </form>
</section>