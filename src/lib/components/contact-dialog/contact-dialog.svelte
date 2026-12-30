<script lang="ts">
  import { onMount } from "svelte";
  import {
    chips,
    reset,
    bindSubmit,
    type TContactVariant,
  } from "./contact-dialog";
  import {
    dialogState,
    type TDialogState,
  } from "#lib/handlers/dialog.handler/dialog.handler.ts";
  import { initForm } from "#lib/handlers/form.handler/form.handler.ts";
  import { EMAIL_LIMITS } from "#lib/shared/email-limits.ts";

  let { variant = "chat" }: { variant?: TContactVariant } = $props();

  const isCv = $derived(variant === "cv");
  const prefix = $derived(isCv ? "cv" : "hmu");

  let pos: TDialogState = $state("closed");
  let dialog = $state<HTMLDialogElement>();
  let form: HTMLFormElement;
  let reason: HTMLInputElement | null = $state(null);

  onMount(() => {
    if (form) {
      initForm(form);
      bindSubmit(form, dialog!, variant);
    }
  });

  export function open() {
    if (dialog) {
      dialogState().open(dialog);
    }
  }
</script>

<dialog
  bind:this={dialog}
  class="backdrop:bg-dh-black/65 font-space-mono m-auto max-h-[85%] w-[88vw] max-w-2xl backdrop:blur-md md:w-2/3 lg:w-[44%]"
  id={isCv ? "requestCvDialog" : "hitMeUpDialog"}
>
  <div class="bg__grid">
    <!-- <div class="grid__block"></div> -->
  </div>
  <div
    class="btn__close bg-dh-orange mb-3 flex flex-row justify-between p-3 pr-6"
  >
    <h3 class="card-title pl-9 font-bold text-white">
      {isCv ? "Request CV" : "Hit Me Up"}
    </h3>
    <button
      onclick={() => (dialog ? dialogState().close(dialog, form) : "")}
      id={isCv ? "btnCloseCvForm" : "btnCloseHmuForm"}
      class="hover:text-dh-orange w-6 rounded-md text-center text-white hover:bg-white"
    >
      <img
        src="../assets/vectors/close-small.svg"
        class="filter--white hover:filter--orange!"
        alt="dialog close icon"
      />
    </button>
  </div>

  <form
    bind:this={form}
    class="flex flex-col gap-3 p-3 px-12"
    id={isCv ? "formRequestCv" : "formHitMeUp"}
    action="/"
    method="GET"
  >
    <div class="grid grid-rows-1 gap-3 sm:grid-cols-2">
      <div class="form__group">
        <label
          class="text-dh-black text-sm"
          for="{prefix}Firstname"
          title="firstname">First name<sup>*</sup></label
        >
        <input
          placeholder="Bruce"
          type="text"
          id="{prefix}Firstname"
          name="Firstname"
          class="border-dh-black pointer-events-auto w-full border-2 px-2 py-2"
          maxlength="20"
          minlength="3"
          required
        />
        <small
          hidden
          id="{prefix}FirstnameErr"
          class="form--error text-dh-orange text-sm text-[0.7em] tracking-[0.08em]"
          >please enter your firstname</small
        >
      </div>
      <div class="form__group">
        <label
          class="text-dh-black text-sm"
          for="{prefix}Lastname"
          title="lastname">Last name<sup>*</sup></label
        >
        <input
          placeholder="Wayne"
          type="text"
          id="{prefix}Lastname"
          name="Lastname"
          class="border-dh-black pointer-events-auto w-full border-2 px-2 py-2"
          maxlength="20"
          minlength="3"
          required
        />
        <small
          hidden
          id="{prefix}LastnameErr"
          class="form--error text-dh-orange text-sm text-[0.7em] tracking-[0.08em]"
          >please enter your lastname</small
        >
      </div>
    </div>

    <div class="form__group grid">
      <label class="text-dh-black text-sm" for="{prefix}Email" title="email"
        >E-Mail<sup>*</sup></label
      >
      <input
        placeholder="Batman@Wayne.co"
        id="{prefix}Email"
        type="email"
        name="email"
        maxlength={EMAIL_LIMITS.email}
        class="border-dh-black pointer-events-auto border-2 px-2 py-2"
        required
      />
      <small
        hidden
        id="{prefix}EmailErr"
        class="form--error text-dh-orange text-sm text-[0.7em] tracking-[0.08em]"
        >please enter your email</small
      >
    </div>

    {#if isCv}
      <div class="form__group grid">
        <label class="text-dh-black text-sm" for="cvCompany" title="company"
          >Company name<sup>*</sup></label
        >
        <input
          placeholder="Wayne Enterprises"
          id="cvCompany"
          type="text"
          name="Company"
          class="border-dh-black pointer-events-auto border-2 px-2 py-2"
          maxlength="50"
          required
        />
        <small
          hidden
          id="cvCompanyErr"
          class="form--error text-dh-orange text-sm text-[0.7em] tracking-[0.08em]"
          >please enter your company name</small
        >
      </div>
    {:else}
      <div class="form__group grid h-fit">
        <label class="text-dh-black text-sm" for="hmuReason" title="reason"
          >Reason</label
        >
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <div
          id="hmuReasonList"
          class="border-dh-black flex h-fit min-h-10 w-full flex-row flex-wrap items-center gap-3 border-2 bg-white px-2 py-2"
          onfocus={() => {
            reason ? reason.focus() : "";
          }}
        >
          {#each $chips as chip (chip[0])}
            <span
              class="bg-dh-orange flex h-[1.6em] flex-row items-start rounded-xl px-2 font-semibold text-white"
              >{chip[1]}<button
                type="button"
                class="pr-3 pl-1"
                onmousedown={(ev) => {
                  chips.deleteChip(chip[0]);
                }}>x</button
              ></span
            >
          {/each}
          <input
            bind:this={reason}
            onkeydown={(k) => {
              if (k.key === "Enter") {
                k.preventDefault();
                if (reason && chips.createChip(reason.value)) {
                  reason.value = "";
                }
              }
              if (k.code === "Backspace" && $chips.size > 0) {
                chips.popChip();
              }
            }}
            id="hmuReason"
            type="text"
            name="Reason"
            maxlength={EMAIL_LIMITS.reason}
            class="pointer-events-auto w-fit pl-1 focus-visible:outline-none"
          />
        </div>
        <small
          hidden
          id="hmuReasonErr"
          class="form--error text-dh-orange text-sm text-[0.7em] tracking-[0.08em]"
          >reason can't be blank</small
        >
      </div>
    {/if}

    <div class="form__group grid">
      <label class="text-dh-black text-sm" for="{prefix}Message" title="message"
        >{isCv ? "Reason" : "What's up?"}<sup>*</sup></label
      >
      <textarea
        placeholder={isCv ? "What's the role?" : "How can I help you?"}
        id="{prefix}Message"
        name="message"
        rows="3.6"
        style="resize: none"
        class="border-dh-black pointer-events-auto border-2 pl-2"
        maxlength="240"
        required></textarea>
      <small
        hidden
        id="{prefix}MessageErr"
        class="form--error text-dh-orange text-sm text-[0.7em] tracking-[0.08em]"
        >{isCv ? "Reason is required" : "Tell me what's up"}</small
      >
    </div>

    <div class="card-body self-end py-3">
      <button
        type="button"
        onclick={() => (form ? reset(form) : "")}
        id="clear"
        class="btn pointer-events-auto bg-gray-400 text-zinc-50"
      >
        Clear
      </button>
      <button
        type="submit"
        id={isCv ? "btnSubmitCvForm" : "btnSubmitHmuForm"}
        class="btn bg-dh-orange pointer-events-auto text-zinc-50"
      >
        {isCv ? "REQUEST CV" : "HIT ME UP!"}
      </button>
    </div>
  </form>
</dialog>
