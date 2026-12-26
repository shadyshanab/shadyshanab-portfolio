import { gsap } from 'gsap';


export const throwableAnimation = async () => {
    if (typeof window !== "undefined") {
        // Loaded here because both need a window, and pages are rendered on the server too.
        const [{ default: jQuery }, { default: Matter }] = await Promise.all([import('jquery'), import('../../public/assets/plugins/matter.js')]);
        ! function ($) {
            "use strict";
            const restArguments = function (t, e) {
                return e = null == e ? t.length - 1 : +e,
                    function (i, s) {
                        for (var n = Math.max(arguments.length - e, 0), o = Array(n), a = 0; a < n; a++) o[a] = arguments[a + e];
                        switch (e) {
                            case 0:
                                return t.call(this, o);
                            case 1:
                                return t.call(this, i, o);
                            case 2:
                                return t.call(this, i, s, o)
                        }
                        var l = Array(e + 1);
                        for (a = 0; a < e; a++) l[a] = arguments[a];
                        return l[e] = o, t.apply(this, l)
                    }
            },
                tpDelay = restArguments((function (t, e, i) {
                    return setTimeout((function () {
                        return t.apply(null, i)
                    }), e)
                }));
            window.tpDebounce = function (t, e, i) {
                var s, n, o = function (e, i) {
                    s = null, i && (n = t.apply(e, i))
                },
                    a = restArguments((function (a) {
                        if (s && clearTimeout(s), i) {
                            var l = !s;
                            s = setTimeout(o, e), l && (n = t.apply(this, a))
                        } else s = tpDelay(o, e, this, a);
                        return n
                    }));
                return a.cancel = function () {
                    clearTimeout(s), s = null
                }, a
            };

            const t = "tpThrowable";
            let e = {
                roundness: "sharp",
                scrollGravity: !1
            };
            class i {
                constructor(i, s) {
                    this._defaults = e, this._name = t, this.options = {
                        ...e,
                        ...s
                    }, this.DOM = {}, this.DOM.element = i, this.DOM.$element = $(i), this.DOM.throwables = this.DOM.element.querySelectorAll("[data-tp-throwable-el]"), this.onWindowResize = tpDebounce(this.onWindowResize.bind(this), 250), this.bodies = [], this.frames = [], this.fallTime = 0, this.init()
                }
                init() {
                    this.createWorld(), this.createBoundries(), this.createBodies(), this.enableRunner(), this.makeItRain(), this.followScroll(), this.bindResize()
                }
                enableRunner() {
                    this.runnerObserver = new IntersectionObserver((([t]) => {
                        this.runner.enabled = t.isIntersecting;
                        this.passed = !t.isIntersecting && t.boundingClientRect.bottom <= 0;
                        // Left through the top of the section: start the next visit with a fresh fall.
                        if (!t.isIntersecting && t.boundingClientRect.top > 0 && this.frames.length) this.rewindTo(0), this.falling = !1
                    })).observe(this.DOM.element)
                }
                makeItRain() {
                    new IntersectionObserver((([t], e) => {
                        t.isIntersecting && (this.DOM.throwables.forEach((t => {
                            gsap.to(t, {
                                opacity: 1,
                                duration: .35,
                            })
                        })), e.disconnect())
                    })).observe(this.DOM.element)
                }
                bindResize() {
                    window.addEventListener("resize", this.onWindowResize);
                    // The accordion next to it changes the height of the scene.
                    this.sizeObserver = new ResizeObserver(this.onWindowResize), this.sizeObserver.observe(this.DOM.element)
                }
                createWorld() {
                    this.height = this.DOM.element.offsetHeight, this.width = this.DOM.element.offsetWidth, this.engine = Matter.Engine.create(), this.runner = Matter.Runner.create(), this.mouse = Matter.Mouse.create(this.DOM.element), this.DOM.element.removeEventListener("mousewheel", this.mouse.mousewheel), this.DOM.element.addEventListener("mouseleave", this.mouse.mouseup), this.mouseConstraint = Matter.MouseConstraint.create(this.engine, {
                        mouse: this.mouse,
                        constraint: {
                            render: {
                                visible: !1
                            }
                        }
                    }), this.engine.gravity.y = .8, Matter.Composite.add(this.engine.world, [this.mouseConstraint]), Matter.Runner.start(this.runner, this.engine), Matter.Events.on(this.mouseConstraint, "mousedown", (() => {
                        this.DOM.element.style.pointerEvents = "auto"
                    })), Matter.Events.on(this.mouseConstraint, "mouseup", (() => {
                        this.DOM.element.style.pointerEvents = ""
                    })), this.runner.enabled = !1
                }
                createBoundries() {
                    this.boundStart = Matter.Bodies.rectangle(-250, this.height / 2, 500, 4 * this.height, {
                        isStatic: !0
                    }), this.boundEnd = Matter.Bodies.rectangle(this.width + 250, this.height / 2, 500, 4 * this.height, {
                        isStatic: !0
                    }), this.boundBottom = Matter.Bodies.rectangle(0, this.height + 250, 2 * this.width, 500, {
                        isStatic: !0
                    }), Matter.Composite.add(this.engine.world, [this.boundBottom, this.boundStart, this.boundEnd])
                }
                createBodies() {
                    this.DOM.throwables.forEach(((t, e) => {
                        const i = t.querySelector("span"),
                            s = t.getBoundingClientRect(),
                            n = gsap.quickSetter(t, "x", "px"),
                            o = gsap.quickSetter(t, "y", "px"),
                            h = gsap.utils.random(.2 * -Math.PI, .2 * Math.PI),
                            r = gsap.utils.random(s.width / 2, this.width - s.width / 2),
                            a = -s.width - (e * s.height + 10),
                            d = "sharp" === this.options.roundness ? 0 : s.height / 2,
                            u = Matter.Bodies.rectangle(r, a, s.width, s.height, {
                                chamfer: {
                                    radius: d
                                },
                                angle: h,
                                isStatic: !0,
                                restitution: .3,
                                // Air drag keeps the fall slow enough to read the labels.
                                frictionAir: .022
                            });
                        this.bodies.push(u), Matter.Composite.add(this.engine.world, [u]), Matter.Events.on(this.runner, "tick", (() => {
                            this.runner.enabled && (i.style.transform = "translate(-50%, -50%) rotate(" + u.angle.toFixed(2) + "rad)", o(u.position.y.toFixed(1)), n(u.position.x.toFixed(1)))
                        }))
                    }))
                }
                createTopBound() {
                    this.boundTop = Matter.Bodies.rectangle(0, 0, 2 * this.width, 500, {
                        isStatic: !0
                    }), Matter.Composite.add(this.engine.world, [this.boundTop])
                }
                makeScrollGravity() {
                    let t = 0;
                    Matter.Events.on(this.runner, "tick", (() => {
                        const e = document.documentElement.scrollTop - document.documentElement.clientTop,
                            i = e - t;
                        this.engine.gravity.y = .7 - gsap.utils.clamp(-2, 4, .1 * i), t = e
                    }))
                }
                updateBoundries() {
                    this.boundTop && Matter.Body.setVertices(this.boundTop, Matter.Bodies.rectangle(0, -250, 2 * this.width, 500, {
                        isStatic: !0
                    }).vertices), this.boundStart && (Matter.Body.setPosition(this.boundStart, {
                        x: -250,
                        y: this.height / 2
                    }), Matter.Body.setVertices(this.boundStart, Matter.Bodies.rectangle(-250, this.height / 2, 500, 4 * this.height, {
                        isStatic: !0
                    }).vertices)), this.boundEnd && (Matter.Body.setPosition(this.boundEnd, {
                        x: this.width + 250,
                        y: this.height / 2
                    }), Matter.Body.setVertices(this.boundEnd, Matter.Bodies.rectangle(this.width + 250, this.height / 2, 500, 4 * this.height, {
                        isStatic: !0
                    }).vertices)), this.boundBottom && (Matter.Body.setPosition(this.boundBottom, {
                        x: 0,
                        y: this.height + 250
                    }), Matter.Body.setVertices(this.boundBottom, Matter.Bodies.rectangle(0, this.height + 250, 2 * this.width, 500, {
                        isStatic: !0
                    }).vertices))
                }
                updateBodies() {
                    this.DOM.throwables.forEach(((t, e) => {
                        const i = this.bodies[e],
                            s = t.getBoundingClientRect(),
                            n = "sharp" === this.options.roundness ? 0 : s.height / 2,
                            o = Matter.Bodies.rectangle(i.position.x, i.position.y, s.width, s.height, {
                                chamfer: {
                                    radius: n
                                },
                                angle: i.angle
                            });
                        this.frames.forEach((({ pieces }) => {
                            pieces[e].x = Math.max(s.width / 2, Math.min(pieces[e].x, this.width - s.width / 2))
                        }));
                        if (Matter.Body.setVertices(i, o.vertices), i.position.y > this.height && Matter.Body.setPosition(i, {
                            y: this.height / 2,
                            x: i.position.x
                        }), i.position.x > this.width) {
                            var h = gsap.utils.random(s.width / 2, this.width - s.width / 2);
                            Matter.Body.setPosition(i, {
                                y: i.position.y,
                                x: h
                            })
                        }
                    }))
                }
                // Scrolling down lets the pieces fall. The fall is recorded, and scrolling up plays
                // that recording backwards at the same speed. Either can take over at any moment.
                followScroll() {
                    let turn = window.scrollY, down = !0, last = performance.now();
                    // Not the runner's tick: that one stops while the scene is out of view.
                    this.onTick = () => {
                        if (!this.DOM.element.isConnected) return this.destroy();
                        const now = performance.now(), step = Math.min(now - last, 50), y = window.scrollY;
                        last = now;
                        if (down ? y > turn : y < turn) turn = y;
                        else if (Math.abs(y - turn) > 10) down = !down, turn = y;
                        if (!this.runner.enabled) {
                            // Scrolled past before it was over: finish the fall out of sight, so the pile is there on the way back.
                            this.passed && this.hurry(4);
                            return
                        }
                        const { top, bottom } = this.DOM.element.getBoundingClientRect(), view = window.innerHeight;
                        this.viewTop = Math.max(0, -top), this.viewBottom = view - top;
                        // Start once the floor is about to come into view, so the whole fall can be seen.
                        if (down) {
                            if (this.fallTime > 0 || bottom < view * 1.25) {
                                this.fall(step);
                                // Nothing to see until the first piece reaches the top of the screen.
                                this.bodies.every((b => b.position.y < this.viewTop - 40)) && this.hurry(4)
                            }
                        }
                        // Coming back from below, wait until the whole pile is in view.
                        else if (this.frames.length && (!this.falling || bottom > Math.min(this.pileHeight() + 100, view * .8))) this.rewind(step)
                    };
                    gsap.ticker.add(this.onTick)
                }
                hurry(steps) {
                    for (let i = 0; i < steps && !this.landed; i++) this.fall(1000 / 60), Matter.Engine.update(this.engine, 1000 / 60)
                }
                pileHeight() {
                    return this.height - Math.min(...this.bodies.map((b => b.position.y)))
                }
                fall(step) {
                    if (!this.falling) {
                        // Pick up from the current frame with the speed the pieces had there.
                        this.falling = !0, this.landed = this.landed && !this.rewound, this.rewound = !1;
                        const frame = this.frames[this.frames.length - 1];
                        frame && !this.landed && this.bodies.forEach(((body, i) => {
                            if (this.fallTime <= 80 * i) return;
                            Matter.Body.setStatic(body, !1);
                            Matter.Body.setVelocity(body, { x: frame.pieces[i].vx, y: frame.pieces[i].vy });
                            Matter.Body.setAngularVelocity(body, frame.pieces[i].spin)
                        }))
                    }
                    if (this.landed) return;
                    this.bodies.forEach(((body, i) => {
                        body.isStatic && this.fallTime >= 80 * i && Matter.Body.setStatic(body, !1)
                    }));
                    if (!this.boundTop && this.bodies.every((b => b.position.y > this.height / 2))) {
                        this.createTopBound();
                        this.options.scrollGravity && !this.scrollGravityOn && (this.scrollGravityOn = !0, this.makeScrollGravity())
                    }
                    this.frames.push({
                        time: this.fallTime,
                        pieces: this.bodies.map((b => ({
                            x: b.position.x, y: b.position.y, angle: b.angle,
                            vx: b.velocity.x, vy: b.velocity.y, spin: b.angularVelocity
                        })))
                    });
                    this.fallTime += step;
                    this.checkLanded()
                }
                // Everything still for a while: stop recording and drop the still frames.
                checkLanded() {
                    const now = this.frames[this.frames.length - 1];
                    if (now.time < 80 * this.bodies.length + 400) return;
                    let i = this.frames.length - 1;
                    while (i > 0 && now.time - this.frames[i].time < 250) i--;
                    const still = this.frames[i].pieces.every(((p, k) =>
                        Math.hypot(p.x - now.pieces[k].x, p.y - now.pieces[k].y) < .6 && Math.abs(p.angle - now.pieces[k].angle) < .01));
                    if (still || now.time > 8000) this.landed = !0, still && (this.frames.length = i + 1, this.fallTime = this.frames[i].time)
                }
                rewind(step) {
                    if (this.falling) {
                        this.falling = !1;
                        // Let go of a piece that is being dragged.
                        this.mouseConstraint.constraint.bodyB = this.mouseConstraint.body = null;
                        this.DOM.element.style.pointerEvents = "";
                        // Pieces moved by hand after landing first glide back onto the recording.
                        const end = this.frames[this.frames.length - 1];
                        this.moved = this.bodies.map(((b, i) => ({
                            x: b.position.x - end.pieces[i].x, y: b.position.y - end.pieces[i].y, angle: b.angle - end.pieces[i].angle
                        }))), this.glide = 1, this.pace = 1
                    }
                    this.glide = Math.max(0, this.glide - step / 600);
                    // Keep a readable speed: hurry through the slow settling of the pile, slow down the fast part.
                    // Only pieces on screen count.
                    const end = this.frames.length - 1, now = this.frames[end], before = this.frames[Math.max(0, end - 6)],
                        speed = now.time > before.time ? Math.max(0, ...now.pieces.map(((p, i) => p.y < this.viewTop - 40 || p.y > this.viewBottom + 40 ? 0 : Math.hypot(p.x - before.pieces[i].x, p.y - before.pieces[i].y)))) / (now.time - before.time) : 1;
                    this.pace += (gsap.utils.clamp(.4, 8, .3 / Math.max(speed, .001)) - this.pace) * Math.min(1, step / 80);
                    this.fallTime > 0 && this.rewindTo(Math.max(0, this.fallTime - step * this.pace))
                }
                rewindTo(time) {
                    if (this.boundTop) Matter.Composite.remove(this.engine.world, this.boundTop), this.boundTop = null;
                    // Drop the frames that have been played, keeping the one after `time` to blend with.
                    let next = this.frames[this.frames.length - 1];
                    while (this.frames.length > 1 && this.frames[this.frames.length - 1].time > time) next = this.frames.pop();
                    const frame = this.frames[this.frames.length - 1],
                        mix = next.time > frame.time ? Math.min(1, (time - frame.time) / (next.time - frame.time)) : 0,
                        glide = time > 0 ? gsap.parseEase("sine.inOut")(this.glide || 0) : 0;
                    this.fallTime = time, this.rewound = !0;
                    this.bodies.forEach(((body, i) => {
                        const a = frame.pieces[i], b = next.pieces[i], off = this.moved ? this.moved[i] : { x: 0, y: 0, angle: 0 };
                        body.isStatic || Matter.Body.setStatic(body, !0);
                        Matter.Body.setPosition(body, { x: a.x + (b.x - a.x) * mix + off.x * glide, y: a.y + (b.y - a.y) * mix + off.y * glide });
                        Matter.Body.setAngle(body, a.angle + (b.angle - a.angle) * mix + off.angle * glide)
                    }))
                }
                refresh() {
                    if (this.height === this.DOM.element.offsetHeight && this.width === this.DOM.element.offsetWidth) return !1;
                    this.height = this.DOM.element.offsetHeight, this.width = this.DOM.element.offsetWidth;
                    const t = setTimeout((() => {
                        this.updateBoundries(), this.updateBodies(), clearTimeout(t)
                    }))
                }
                onWindowResize() {
                    this.refresh()
                }
                destroy() {
                    gsap.ticker.remove(this.onTick), this.runner.enabled = !1, Matter.Runner.stop(this.runner), window.removeEventListener("resize", this.onWindowResize), this.sizeObserver.disconnect()
                }
            }
            $.fn[t] = function (e) {
                return this.each((function () {
                    const s = {
                        ...$(this).data("throwable-options"),
                        ...e
                    };
                    $.data(this, "plugin_" + t) || $.data(this, "plugin_" + t, new i(this, s))
                }))
            }
        }(jQuery), jQuery(document).ready((function ($) {
            $("[data-tp-throwable-scene]").tpThrowable()
        }));
    }
};
