---
title: What's New?
layout: default
nav_order: 7
---

<div class="hero cherri-3" markdown="1">
<img src="/assets/cherri_3_icon.webp" width="288" height="288" alt="Cherri 3 icon">

<div markdown="1">
# Cherri 3
{: .fs-10 }

Three big upgrades to the language and its tools.
{: .text-grey-dk-000 }

<a
    href="https://playground.cherrilang.org"
    target="_blank"
    class="btn btn-primary hero-button">
    <svg class="btn-icon" aria-hidden="true" focusable="false"><use xlink:href="#svg-play"></use></svg> Try Cherri 3
</a> [Install](/install){: .btn .hero-button }
{: .fs-5 }
</div>
</div>

## Inline support

Expressions now work wherever you need a value, including action arguments, conditions, repeat counts, arrays and dictionaries. Actions can be called inline, and variables can be used inside arrays, dictionaries and raw actions.

**Expressions wherever you need a value**

```cherri
@price = 20
@quantity = 3

const total = @price * @quantity + 5

if @price * @quantity > 50 {
    alert("Total: {total}", "Big order!")
}

repeat i for @quantity + 1 {
    show("Item {i}")
}

@summary = {"subtotal": @price * @quantity, "shipping": @quantity * 2}
```

**Inline action calls**

```cherri
#include 'actions/device'
#include 'actions/math'
#include 'actions/text'

@rolls = [randomNumber(1, 6), randomNumber(1, 6), randomNumber(1, 6)]
const total = randomNumber(1, 6) + randomNumber(1, 6)

alert(uppercase("You rolled {total}"), getDeviceDetail("Device Name"))

@status = {"battery": getBatteryLevel(), "rounded": round(randomNumber(1, 100) / 10)}
```

**Variables inside arrays and dictionaries**

```cherri
@name = "Cherri"
const version = 3

@tags = [@name, "Shortcuts", version]
@release = {"name": @name, "version": version, "tags": @tags}
```

**Variables as files in form requests**

```cherri
#include 'actions/web'

@photo = ShortcutInput

formRequest("https://example.com/upload", "POST", {
    "file": @photo,
    "title": "Vacation"
})
```

**Variables in raw actions**

```cherri
@message = "Hello, world!"

rawAction("is.workflow.actions.notification", {
    "WFNotificationActionTitle": @message,
    "WFNotificationActionBody": "Sent from Cherri"
})
```

[Learn more](/language/expressions){: .btn }

---

## Ternaries and nil coalescing

Use a condition as a value, choose between two values with a ternary, or fall back to another value with `??`.

```cherri
@score = 80
@name = ""

const passed = @score >= 60
const grade = @score >= 60 ? "Pass" : "Fail"
const displayName = @name ?? "Guest"

show("{displayName}: {grade}")
```

[Learn more](/language/expressions#conditional-values){: .btn }

---

## Native else if

`else if` now compiles to the Shortcuts Otherwise If action. You can chain as many `else if` branches as you need.

Requires iOS 27 or later.
{: .text-grey-dk-000 .fs-3 }

```cherri
const roll = randomNumber(1, 6)

if roll == 6 {
    alert("You rolled a 6!", "Jackpot")
} else if roll >= 4 {
    show("Nice roll: {roll}")
} else if roll >= 2 {
    show("Not bad: {roll}")
} else {
    show("Better luck next time: {roll}")
}
```

[Learn more](/language/control-flow#else-if){: .btn }

---

## More actions and automation triggers

New actions for Clock, Photos, Reminders, Notes and more, plus new automation triggers like keyboard, CarPlay, Airplane Mode and Low Power Mode.

[Learn more about actions](/language/actions){: .btn }
[Learn more about automations](/language/automations){: .btn }

---

## Faster compiles

Cherri 3 compiles the same code 2x faster on average than Cherri v2.4, from a small shortcut to one with thousands of actions.

{% assign comparison = site.data.benchmarks_comparison %}
{% assign baseline_times_ms = comparison.workloads | map: "baseline_min_ms" %}
{% assign candidate_times_ms = comparison.workloads | map: "candidate_min_ms" %}
{% assign slowest_ms = baseline_times_ms | concat: candidate_times_ms | sort | last | times: 1.0 %}
{% assign tick_steps_ms = "1,2,5,10,20,50,100,200,500,1000,2000,5000,10000" | split: "," %}
{% comment %}Leave room after the slowest bar for its time label{% endcomment %}
{% assign axis_max_ms = slowest_ms | divided_by: 0.8 %}
{% for tick_step_text in tick_steps_ms %}
{% assign tick_step_ms = tick_step_text | plus: 0 %}
{% assign tick_count = axis_max_ms | divided_by: tick_step_ms | floor %}
{% if tick_count <= 5 %}{% break %}{% endif %}
{% endfor %}
{% assign categories_workload = comparison.workloads | where: "id", "categories" | first %}
{% assign categories_time_ratio = categories_workload.candidate_min_ms | divided_by: categories_workload.baseline_min_ms %}
{% assign categories_percent_faster = 1.0 | minus: categories_time_ratio | times: 100 | round %}

<figure class="box benchmark-chart">
<figcaption>
Time to compile the same code with Cherri {{ comparison.baseline.version }} and Cherri {{ comparison.candidate.version }}. Shorter is faster.
</figcaption>
<div class="benchmark-plot" style="--tick-width: {{ tick_step_ms | times: 100.0 | divided_by: axis_max_ms }}%">
<span class="benchmark-axis-title">Code compiled</span>
<div class="benchmark-bars">
{%- for workload in comparison.workloads %}
{%- assign speedup = workload.baseline_min_ms | times: 1.0 | divided_by: workload.candidate_min_ms | round: 1 %}
<div class="benchmark-group">
<div class="benchmark-group-heading"><span class="benchmark-group-label">{{ workload.label }}</span><span class="benchmark-group-detail">{% if workload.included_categories > 0 %}{{ workload.included_categories }} categories included{% else %}{% include number_with_commas.html number=workload.actions %} actions{% endif %}</span><span class="benchmark-speedup">{{ speedup }}x faster</span></div>
<div class="benchmark-track"><span class="benchmark-bar benchmark-bar-candidate" style="width: {{ workload.candidate_min_ms | times: 100.0 | divided_by: axis_max_ms }}%">{{ comparison.candidate.version }}</span><span class="benchmark-time">{% include benchmark_time.html ms=workload.candidate_min_ms %}</span></div>
<div class="benchmark-track"><span class="benchmark-bar benchmark-bar-baseline" style="width: {{ workload.baseline_min_ms | times: 100.0 | divided_by: axis_max_ms }}%">{{ comparison.baseline.version }}</span><span class="benchmark-time">{% include benchmark_time.html ms=workload.baseline_min_ms %}</span></div>
</div>
{%- endfor %}
</div>
<div class="benchmark-axis" aria-hidden="true">
{%- for tick_index in (0..tick_count) %}
{%- assign tick_ms = tick_index | times: tick_step_ms %}
<span style="left: {{ tick_ms | times: 100.0 | divided_by: axis_max_ms }}%">{% include benchmark_time.html ms=tick_ms %}</span>
{%- endfor %}
</div>
</div>
</figure>

<details class="benchmark-note">
<summary>How these times were measured</summary>
<p>Measured on {{ comparison.machine.cpu }}, {{ comparison.machine.os }}, {{ comparison.machine.go }}, on {{
comparison.measured_on }}. Cherri {{ comparison.baseline.version }} was built from <code>{{ comparison.baseline.ref }}</code>
at commit <code>{{ comparison.baseline.commit }}</code> and Cherri {{ comparison.candidate.version }} from
<code>{{ comparison.candidate.ref }}</code> at commit <code>{{ comparison.candidate.commit }}</code>. Each time is the
fastest wall-clock time of the whole cherri process, with signing skipped, out of {{ comparison.method.measured_runs }}
runs after {{ comparison.method.warmup_runs }} warmup runs. The two versions ran alternately. Both compiled the same
code, which mixes variables, constants, math, if/else, repeat and for-each loops, except that Cherri
{{ comparison.baseline.version }} writes the repeat index as <code>@index</code>. Cherri {{ comparison.candidate.version }}
compiles that code to slightly more actions, so the action counts shown are Cherri {{ comparison.candidate.version }}'s.
Signing is done by Apple's tool and is not included.</p>
</details>

---

## Also in Cherri 3

- **Control flow output to variables** - Assign the output of `if`, `menu`, `repeat` and `for` statements to a variable, not just a constant.
- **Dictionary import question defaults** - Import questions can have a dictionary default value.
- **Import signed Shortcuts** - Import a signed Shortcut file straight into Cherri.
- **Better includes** - Include paths resolve relative to the file that includes them.
- **Faster includes** - Including files no longer rescans everything already included, so compile time grows in step with the number of includes. A project that includes 1,600 files compiles in under half a second, down from 23 seconds in Cherri 2.4, and a file that includes every standard library category compiles about {{ categories_percent_faster }}% faster.
- **Package fixes and improvements** - Installing a package also installs its dependencies, and a package's files and includes stay inside its own folder.

## Introducing Cherri 3

A presentation about the Cherri 3 project update, about 40 minutes long.

<iframe class="mb-6" style="width: 100%; height: auto; aspect-ratio: 16 / 9;" src="https://www.youtube.com/embed/8lkO_HoijRU?si=mNk6gYB0KOwAQP_L" title="Cherri 3 presentation" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

[View full release notes](https://github.com/electrikmilk/cherri/releases){: .btn .btn-primary .hero-button }
{: .text-center .fs-5 }
