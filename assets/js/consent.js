/* ==========================================================================
   Mécanique Luc Vallerand — Gestion des témoins de mesure d'audience
   Loi 25 (Québec) : Google Analytics est activé par défaut; l'utilisateur
   peut le désactiver en tout temps et son choix est conservé.
   ========================================================================== */
(function () {
	"use strict";

	var STORAGE_KEY = "mlv-consent-analytics";
	var GA_ID = "G-TNM9JC9YL7";
	var denied = false;

	try {
		denied = window.localStorage.getItem(STORAGE_KEY) === "denied";
	} catch (e) {
		denied = false;
	}

	function loadAnalytics() {
		if (window.__mlvGaLoaded) {
			return;
		}
		window.__mlvGaLoaded = true;
		window.dataLayer = window.dataLayer || [];
		window.gtag = window.gtag || function () {
			window.dataLayer.push(arguments);
		};
		window.gtag("js", new Date());
		window.gtag("config", GA_ID, { anonymize_ip: true, cookie_expires: 34128000 });

		var script = document.createElement("script");
		script.async = true;
		script.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
		document.head.appendChild(script);
	}

	function clearAnalyticsCookies() {
		var host = window.location.hostname;
		var domains = ["", host, "." + host];
		var parts = host.split(".");
		if (parts.length > 2) {
			domains.push("." + parts.slice(-2).join("."));
		}

		var cookies = document.cookie ? document.cookie.split(";") : [];
		cookies.forEach(function (cookie) {
			var name = cookie.split("=")[0].trim();
			if (name !== "_ga" && name.indexOf("_ga_") !== 0 && name.indexOf("_gid") !== 0) {
				return;
			}
			domains.forEach(function (domain) {
				document.cookie = name + "=; Max-Age=0; path=/" + (domain ? "; domain=" + domain : "");
			});
		});
	}

	function updateControl() {
		var button = document.querySelector("[data-consent-toggle]");
		var status = document.querySelector("[data-consent-status]");

		if (button) {
			button.textContent = denied ? "Réactiver les témoins Analytics" : "Désactiver les témoins Analytics";
		}
		if (status) {
			status.textContent = denied ? "Témoins Analytics désactivés." : "Témoins Analytics activés.";
		}
	}

	function setDenied(value) {
		denied = value;
		try {
			window.localStorage.setItem(STORAGE_KEY, value ? "denied" : "granted");
		} catch (e) {
			/* Stockage indisponible : le choix vaut pour la page courante. */
		}

		if (value) {
			clearAnalyticsCookies();
			window.location.reload();
			return;
		}

		loadAnalytics();
		updateControl();
	}

	/* Chargement automatique, sauf désactivation explicite. */
	if (!denied) {
		loadAnalytics();
	}

	document.addEventListener("click", function (event) {
		var trigger = event.target.closest ? event.target.closest("[data-consent-toggle]") : null;
		if (!trigger) {
			return;
		}
		event.preventDefault();
		setDenied(!denied);
	});

	window.mlvConsent = {
		enable: function () {
			setDenied(false);
		},
		disable: function () {
			setDenied(true);
		},
		isEnabled: function () {
			return !denied;
		}
	};

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", updateControl);
	} else {
		updateControl();
	}
})();
