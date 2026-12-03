(function () {
	'use strict';

	/*==========  background différé  ==========*/
	var backgrounds = document.querySelectorAll("[data-background]");
	if ("IntersectionObserver" in window) {
		var backgroundObserver = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				if (entry.isIntersecting) {
					entry.target.style.backgroundImage = "url(" + entry.target.getAttribute("data-background") + ")";
					backgroundObserver.unobserve(entry.target);
				}
			});
		}, {
			rootMargin: "300px 0px"
		});
		backgrounds.forEach(function (element) {
			backgroundObserver.observe(element);
		});
	} else {
		backgrounds.forEach(function (element) {
			element.style.backgroundImage = "url(" + element.getAttribute("data-background") + ")";
		});
	}

	/*========== Active Hover  ==========*/
	document.querySelectorAll(".features__area-two-item").forEach(function (item) {
		item.addEventListener("mouseenter", function () {
			document.querySelectorAll(".features__area-two-item").forEach(function (el) {
				el.classList.remove("features__area-two-item-hover");
			});
			item.classList.add("features__area-two-item-hover");
		});
	});

	/*========== Menu mobile maison (LIB-05 / LIB-06) ==========*/
	var MLV_MENU_BREAKPOINT = 991;
	var mlvExpandCounter = 0;
	function mlvSyncMobileMenu() {
		var container = document.querySelector(".responsive-menu");
		var target = document.querySelector(".meanmenu-responsive");
		if (!container || !target) {
			return;
		}
		var isMobile = (window.innerWidth || document.documentElement.clientWidth) <= MLV_MENU_BREAKPOINT;
		var hasContainer = container.classList.contains("mean-container");

		if (!isMobile) {
			if (hasContainer) {
				container.querySelectorAll(".mean-bar, .mean-push").forEach(function (el) {
					el.remove();
				});
				container.classList.remove("mean-container");
				target.style.display = "";
			}
			return;
		}

		if (hasContainer) {
			return;
		}

		container.classList.add("mean-container");
		var bar = document.createElement("div");
		bar.className = "mean-bar";

		var reveal = document.createElement("a");
		reveal.href = "#nav";
		reveal.className = "meanmenu-reveal";
		reveal.setAttribute("aria-label", "Ouvrir le menu de navigation");
		reveal.setAttribute("aria-expanded", "false");
		reveal.innerHTML = "<span></span><span></span><span></span>";

		var nav = document.createElement("nav");
		nav.className = "mean-nav";
		nav.innerHTML = target.innerHTML;
		// Le clone ne doit jamais dupliquer les identifiants du menu d'origine.
		nav.removeAttribute("id");
		var clonedTopUl = nav.querySelector("ul");
		if (clonedTopUl) {
			clonedTopUl.removeAttribute("id");
		}

		bar.appendChild(reveal);
		bar.appendChild(nav);
		container.insertBefore(bar, container.firstChild);
		target.style.display = "none";

		nav.querySelectorAll("ul").forEach(function (ul) {
			ul.style.display = "none";
		});

		nav.querySelectorAll("li").forEach(function (li) {
			var submenu = li.querySelector(":scope > ul");
			if (submenu && !li.querySelector(":scope > .mean-expand")) {
				mlvExpandCounter += 1;
				if (!submenu.id) {
					submenu.id = "mlv-submenu-" + mlvExpandCounter;
				}
				var exp = document.createElement("button");
				exp.type = "button";
				exp.className = "mean-expand";
				exp.id = "mlv-expand-" + mlvExpandCounter;
				exp.setAttribute("aria-label", "Déplier le sous-menu");
				exp.setAttribute("aria-controls", submenu.id);
				exp.setAttribute("aria-expanded", "false");
				exp.textContent = "+";
				li.appendChild(exp);
			}
		});

		var topUl = nav.querySelector("ul");
		if (topUl && topUl.lastElementChild) {
			topUl.lastElementChild.classList.add("mean-last");
		}

		var current = window.location.pathname.split("/").pop() || "index.html";
		nav.querySelectorAll("a").forEach(function (a) {
			if (a.getAttribute("href") === current) {
				a.classList.add("mean-current");
			}
		});
	}

	document.addEventListener("click", function (e) {
		var reveal = e.target.closest(".meanmenu-reveal");
		if (reveal) {
			e.preventDefault();
			var container = reveal.closest(".mean-container");
			var ul = container ? container.querySelector(".mean-nav ul") : null;
			if (reveal.classList.contains("meanclose")) {
				if (ul) {
					ul.style.display = "none";
				}
				if (container) {
					container.querySelectorAll(".mean-expand").forEach(function (exp) {
						exp.classList.remove("mean-clicked");
						exp.textContent = "+";
						exp.setAttribute("aria-expanded", "false");
						exp.setAttribute("aria-label", "Déplier le sous-menu");
					});
					container.querySelectorAll(".mean-nav ul ul").forEach(function (sub) {
						sub.style.display = "none";
					});
				}
			} else if (ul) {
				ul.style.display = "block";
			}
			reveal.classList.toggle("meanclose");
			var expanded = reveal.classList.contains("meanclose");
			reveal.setAttribute("aria-expanded", expanded ? "true" : "false");
			reveal.setAttribute("aria-label", expanded ? "Fermer le menu de navigation" : "Ouvrir le menu de navigation");
			return;
		}

		var expand = e.target.closest(".mean-expand");
		if (expand) {
			e.preventDefault();
			var li = expand.parentElement;
			var ulSub = expand.previousElementSibling;
			if (!ulSub || ulSub.tagName !== "UL") {
				ulSub = li ? li.querySelector(":scope > ul") : null;
			}
			var opening = !expand.classList.contains("mean-clicked");
			expand.classList.toggle("mean-clicked", opening);
			expand.textContent = opening ? "-" : "+";
			expand.setAttribute("aria-expanded", opening ? "true" : "false");
			expand.setAttribute("aria-label", opening ? "Replier le sous-menu" : "Déplier le sous-menu");
			if (ulSub) {
				ulSub.style.display = opening ? "block" : "none";
			}
			return;
		}

		var navLink = e.target.closest(".mean-nav a:not(.mean-expand)");
		if (navLink) {
			var revealOpen = document.querySelector(".meanmenu-reveal.meanclose");
			if (revealOpen) {
				revealOpen.click();
			}
		}
	});

	mlvSyncMobileMenu();
	window.addEventListener("resize", mlvSyncMobileMenu);

	/*==========  Features  ==========*/
	if (document.querySelector(".features-slider") && window.Swiper) {
		new Swiper(".features-slider", {
			slidesPerView: 4,
			loop: true,
			speed: 1500,
			breakpoints: {
				0: {
					slidesPerView: 1
				},
				640: {
					slidesPerView: 2
				},
				991: {
					slidesPerView: 3
				},
				1400: {
					slidesPerView: 4
				}
			}
		});
	}

	/*==========  Brand  ==========*/
	if (document.querySelector(".sponsors-slider") && window.Swiper) {
		new Swiper(".sponsors-slider", {
			slidesPerView: 3,
			loop: true,
			speed: 1500,
			spaceBetween: 120,
			breakpoints: {
				0: {
					spaceBetween: 50,
					slidesPerView: 2
				},
				575: {
					spaceBetween: 80,
					slidesPerView: 3
				},
				992: {
					slidesPerView: 4
				},
				1200: {
					slidesPerView: 3
				}
			}
		});
	}

	/*==========  testimonial  ==========*/
	if (document.querySelector(".reviews") && window.Swiper) {
		new Swiper(".reviews", {
			slidesPerView: 1,
			loop: true,
			speed: 1000,
			spaceBetween: 30,
			pagination: {
				el: ".reviews-pagination",
				clickable: true
			}
		});
	}

	/*========== Active Hover  ==========*/
	document.querySelectorAll(".Services__area-item").forEach(function (item) {
		item.addEventListener("mouseenter", function () {
			document.querySelectorAll(".Services__area-item").forEach(function (el) {
				el.classList.remove("Services__area-item-hover");
			});
			item.classList.add("Services__area-item-hover");
		});
	});
	document.querySelectorAll(".features__area-item").forEach(function (item) {
		item.addEventListener("mouseenter", function () {
			document.querySelectorAll(".features__area-item").forEach(function (el) {
				el.classList.remove("features__area-item-hover");
			});
			item.classList.add("features__area-item-hover");
		});
	});

	/*========== scroll to top  ==========*/
	var scrollPath = document.querySelector(".scroll-up path");
	if (scrollPath) {
		var pathLength = scrollPath.getTotalLength();
		scrollPath.style.transition = scrollPath.style.WebkitTransition = "none";
		scrollPath.style.strokeDasharray = pathLength + " " + pathLength;
		scrollPath.style.strokeDashoffset = pathLength;
		scrollPath.style.transition = scrollPath.style.WebkitTransition = "stroke-dashoffset 10ms linear";
		var updatescroll = function () {
			var scroll = window.pageYOffset || document.documentElement.scrollTop || 0;
			var height = (document.documentElement.scrollHeight || document.body.scrollHeight) - window.innerHeight;
			var offset = height ? pathLength - (scroll * pathLength / height) : pathLength;
			scrollPath.style.strokeDashoffset = offset;
			var scrollUp = document.querySelector(".scroll-up");
			if (scrollUp) {
				if (scroll > 50) {
					scrollUp.classList.add("active-scroll");
				} else {
					scrollUp.classList.remove("active-scroll");
				}
			}
		};
		updatescroll();
		var scrollTicking = false;
		window.addEventListener("scroll", function () {
			if (scrollTicking) {
				return;
			}
			scrollTicking = true;
			window.requestAnimationFrame(function () {
				updatescroll();
				scrollTicking = false;
			});
		}, { passive: true });

		var scrollBtn = document.querySelector(".scroll-up");
		if (scrollBtn) {
			var scrollToTop = function () {
				var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
				window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
			};
			scrollBtn.addEventListener("click", function (e) {
				e.preventDefault();
				scrollToTop();
				return false;
			});
			scrollBtn.addEventListener("keydown", function (e) {
				if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
					if (e.key === " " || e.key === "Spacebar") {
						e.preventDefault();
					}
					scrollToTop();
				}
			});
		}
	}

	/*========== Événements GA4 ==========*/
	function mlvTrack(name, params) {
		if (typeof gtag !== "function") {
			return;
		}
		gtag("event", name, Object.assign({ transport_type: "beacon" }, params || {}));
	}

	document.addEventListener("click", function (e) {
		var link = e.target.closest("a[href]");
		if (!link) {
			return;
		}
		var href = link.getAttribute("href") || "";
		var label = (link.getAttribute("aria-label") || link.textContent || "").replace(/\s+/g, " ").trim();
		var params = {
			link_text: label,
			link_url: href
		};

		if (href.indexOf("tel:") === 0) {
			mlvTrack("appel_telephone", params);
			return;
		}

		if (href.indexOf("mailto:") === 0) {
			mlvTrack("courriel", params);
			return;
		}

		if (link.classList.contains("theme-btn-1") && /(^|\/)contact\.html(?:[?#]|$)/.test(href)) {
			mlvTrack("demande_soumission", params);
			return;
		}

		var service = href.match(/(?:^|\/)services-([a-z]+)\.html(?:[?#]|$)/);
		if (service) {
			params.service = service[1];
			mlvTrack("clic_service", params);
		}
	});

	document.addEventListener("submit", function (e) {
		var form = e.target;
		if (!form || !form.getAttribute) {
			return;
		}
		var action = form.getAttribute("action") || "";
		if (action.indexOf("formspree.io") === -1) {
			return;
		}
		var serviceField = form.querySelector('[name="service"]');
		mlvTrack("formulaire_envoye", {
			form_id: form.classList.contains("mlv-contact__form") ? "contact" : "autre",
			service: serviceField ? serviceField.value : ""
		});
	});

	/*========== Envoi des formulaires Formspree ==========*/
	document.addEventListener("submit", function (e) {
		var form = e.target;
		if (!form || !form.getAttribute) {
			return;
		}
		var action = form.getAttribute("action") || "";
		if (action.indexOf("formspree.io") === -1) {
			return;
		}
		var status = form.querySelector("[data-form-status]") || form.querySelector("#form-status") || document.querySelector("#form-status");
		if (!status || typeof fetch !== "function" || typeof FormData !== "function") {
			return;
		}
		if (form.getAttribute("data-mlv-submitting") === "true") {
			e.preventDefault();
			return;
		}
		e.preventDefault();
		form.setAttribute("data-mlv-submitting", "true");
		status.className = (status.className || "").replace(/\bis-(success|error)\b/g, "").trim();
		status.textContent = "Envoi en cours...";
		fetch(action, {
			method: "POST",
			headers: { "Accept": "application/json" },
			body: new FormData(form)
		}).then(function (response) {
			return response.json().catch(function () { return {}; }).then(function (data) {
				if (!response.ok) {
					var err = new Error("HTTP " + response.status);
					err.data = data;
					err.status = response.status;
					throw err;
				}
				return data;
			});
		}).then(function () {
			status.textContent = "Votre demande a bien été envoyée. Merci, nous vous répondrons rapidement.";
			if (status.className.indexOf("mlv-tool__status") !== -1) status.className += " is-success";
			form.reset();
		}).catch(function (err) {
			var msg = "Une erreur est survenue lors de l'envoi. Veuillez réessayer ou nous appeler directement au 418-313-4032.";
			if (err && err.data && err.data.errors && err.data.errors[0] && err.data.errors[0].message) {
				msg = err.data.errors[0].message;
			} else if (err && err.status === 422) {
				msg = "Certains champs sont invalides ou manquants. Vérifiez le formulaire et réessayez.";
			}
			if (typeof console !== "undefined" && console.error) console.error("Formspree submit error", err);
			status.textContent = msg;
			if (status.className.indexOf("mlv-tool__status") !== -1) status.className += " is-error";
		}).finally(function () {
			form.removeAttribute("data-mlv-submitting");
		});
	});

	/*========== Visionneuse de galerie ==========*/
	var popup = {
		lastFocus: null,
		figures: [],
		currentIndex: 0,
		popupEl: null,
		fig: null,
		img: null,
		bg: null,
		shadow: null,

		init: function () {
			document.querySelectorAll("figure").forEach(function (figure) {
				figure.addEventListener("click", function () {
					popup.open(figure);
				});
				figure.addEventListener("keydown", function (e) {
					if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
						e.preventDefault();
						popup.open(figure);
					}
				});
			});

			document.addEventListener("click", function (e) {
				var img = e.target.closest(".popup img");
				if (img) {
					e.stopPropagation();
					return;
				}
				var popupRoot = e.target.closest(".popup");
				if (popupRoot) {
					popup.close();
				}
			});

			document.addEventListener("keydown", function (e) {
				var activePopup = document.querySelector(".popup");
				if (!activePopup) {
					return;
				}
				if (e.key === "Escape" || e.key === "Esc") {
					e.preventDefault();
					popup.close();
					return;
				}
				if (e.key === "ArrowLeft") {
					e.preventDefault();
					popup.navigate(-1);
					return;
				}
				if (e.key === "ArrowRight") {
					e.preventDefault();
					popup.navigate(1);
					return;
				}
				if (e.key === "Tab") {
					var focusables = Array.prototype.slice.call(
						activePopup.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')
					).filter(function (el) {
						return el.getAttribute("aria-hidden") !== "true";
					});
					if (!focusables.length) {
						e.preventDefault();
						return;
					}
					var first = focusables[0];
					var last = focusables[focusables.length - 1];
					var inside = activePopup.contains(document.activeElement);
					if (e.shiftKey && (!inside || document.activeElement === first)) {
						e.preventDefault();
						last.focus();
					} else if (!e.shiftKey && (!inside || document.activeElement === last)) {
						e.preventDefault();
						first.focus();
					}
				}
			});
		},

		open: function (figure) {
			if (document.querySelector(".popup")) {
				return;
			}
			this.lastFocus = figure;

			var gallery = document.querySelector(".gallery");
			if (gallery) {
				gallery.classList.add("pop");
			}

			var popupEl = document.createElement("div");
			popupEl.className = "popup";
			popupEl.setAttribute("role", "dialog");
			popupEl.setAttribute("aria-modal", "true");
			popupEl.setAttribute("aria-label", "Apercu de la photo");
			document.body.appendChild(popupEl);

			var fig = figure.cloneNode(true);
			fig.removeAttribute("tabindex");
			fig.removeAttribute("role");
			fig.removeAttribute("aria-label");
			popupEl.appendChild(fig);

			var img = fig.querySelector("img");
			var fullSrc = (figure.querySelector("img") || {}).getAttribute ? figure.querySelector("img").getAttribute("src") : "";
			var fresh = document.createElement("img");
			fresh.src = fullSrc;
			fresh.alt = img ? (img.getAttribute("alt") || "") : "";
			if (img && img.getAttribute("width")) {
				fresh.setAttribute("width", img.getAttribute("width"));
			}
			if (img && img.getAttribute("height")) {
				fresh.setAttribute("height", img.getAttribute("height"));
			}
			if (img) {
				img.replaceWith(fresh);
			}

			var bg = document.createElement("div");
			bg.className = "bg";
			popupEl.appendChild(bg);

			var close = document.createElement("button");
			close.type = "button";
			close.className = "close";
			close.setAttribute("aria-label", "Fermer la visionneuse");
			close.addEventListener("click", function (e) {
				e.stopPropagation();
				popup.close();
			});
			fig.appendChild(close);

			var shadow = document.createElement("div");
			shadow.className = "shadow";
			fig.appendChild(shadow);

			shadow.style.backgroundImage = "url(" + fullSrc + ")";
			bg.style.backgroundImage = "url(" + fullSrc + ")";

			var figures = Array.prototype.slice.call(document.querySelectorAll(".gallery figure"));
			this.figures = figures;
			this.currentIndex = figures.indexOf(figure);

			if (figures.length > 1) {
				var prev = document.createElement("button");
				prev.type = "button";
				prev.className = "popup-nav popup-prev";
				prev.setAttribute("aria-label", "Photo precedente");
				prev.innerHTML = "&#10094;";

				var next = document.createElement("button");
				next.type = "button";
				next.className = "popup-nav popup-next";
				next.setAttribute("aria-label", "Photo suivante");
				next.innerHTML = "&#10095;";

				popupEl.appendChild(prev);
				popupEl.appendChild(next);

				prev.addEventListener("click", function (e) {
					e.stopPropagation();
					popup.navigate(-1);
				});
				next.addEventListener("click", function (e) {
					e.stopPropagation();
					popup.navigate(1);
				});
			}

			this.popupEl = popupEl;
			this.fig = fig;
			this.img = fresh;
			this.bg = bg;
			this.shadow = shadow;

			var touchStartX = 0;
			popupEl.addEventListener("touchstart", function (e) {
				if (e.touches && e.touches.length) {
					touchStartX = e.touches[0].clientX;
				}
			});
			popupEl.addEventListener("touchend", function (e) {
				if (e.changedTouches && e.changedTouches.length) {
					var dx = e.changedTouches[0].clientX - touchStartX;
					if (Math.abs(dx) > 50) {
						popup.navigate(dx > 0 ? -1 : 1);
					}
				}
			});

			var self = this;
			setTimeout(function () {
				popupEl.classList.add("pop");
				close.focus();
			}, 10);
		},

		navigate: function (dir) {
			if (!this.figures || this.figures.length < 2) {
				return;
			}
			var len = this.figures.length;
			this.currentIndex = (this.currentIndex + dir + len) % len;
			var figure = this.figures[this.currentIndex];
			var srcImg = figure.querySelector("img");
			var fullSrc = srcImg ? srcImg.getAttribute("src") : "";
			var alt = srcImg ? (srcImg.getAttribute("alt") || "") : "";
			var caption = "";
			var figcaption = figure.querySelector("figcaption");
			if (figcaption) {
				caption = figcaption.innerHTML || "";
			}
			if (this.img) {
				this.img.src = fullSrc;
				this.img.alt = alt;
			}
			var targetCaption = this.fig ? this.fig.querySelector("figcaption") : null;
			if (targetCaption) {
				targetCaption.innerHTML = caption;
			}
			if (this.shadow) {
				this.shadow.style.backgroundImage = "url(" + fullSrc + ")";
			}
			if (this.bg) {
				this.bg.style.backgroundImage = "url(" + fullSrc + ")";
			}
			this.lastFocus = this.figures[this.currentIndex];
		},

		close: function () {
			var gallery = document.querySelector(".gallery");
			if (gallery) {
				gallery.classList.remove("pop");
			}
			var popupRoot = document.querySelector(".popup");
			if (popupRoot) {
				popupRoot.classList.remove("pop");
			}
			if (this.lastFocus) {
				try {
					this.lastFocus.focus();
				} catch (e) { }
				this.lastFocus = null;
			}
			setTimeout(function () {
				var p = document.querySelector(".popup");
				if (p) {
					p.remove();
				}
			}, 100);
		}
	};

	/*========== Événements GA4 mobile ==========*/
	(function () {
		if (typeof gtag !== "function") {
			return;
		}
		var tracked = { 25: false, 50: false, 75: false, 100: false };
		function trackScroll() {
			var h = document.documentElement;
			var scrolled = (h.scrollTop + window.innerHeight) / (h.scrollHeight || 1) * 100;
			[25, 50, 75, 100].forEach(function (t) {
				if (!tracked[t] && scrolled >= t) {
					tracked[t] = true;
					gtag("event", "scroll_depth", { percent: t, transport_type: "beacon" });
				}
			});
		}
		window.addEventListener("scroll", trackScroll, { passive: true });

		var start = Date.now();
		window.addEventListener("pagehide", function () {
			var seconds = Math.round((Date.now() - start) / 1000);
			gtag("event", "temps_sur_page", { seconds: seconds, transport_type: "beacon" });
		});

		document.addEventListener("click", function (e) {
			var link = e.target.closest(".mean-nav a");
			if (!link) {
				return;
			}
			gtag("event", "clic_menu_mobile", { link_url: link.getAttribute("href") || "", transport_type: "beacon" });
		});
	})();

	popup.init();

	// Service worker (cache offline) — enregistrement différé
	if ("serviceWorker" in navigator) {
		window.addEventListener("load", function () {
			navigator.serviceWorker.register("sw.js").catch(function () { });
		});
	}
})();
