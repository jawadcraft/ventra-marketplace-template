"use client";

import { useState } from "react";
import { MapPin, Pencil, Plus, Star, Trash2 } from "lucide-react";
import type { Address } from "@/types/marketplace";
import { uid } from "@/lib/utils";
import { useCommerceHydrated, useCommerceStore } from "@/store/useCommerceStore";
import { useUiStore } from "@/store/useUiStore";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { EmptyState } from "@/components/ui/Primitives";
import { SelectField, TextField } from "@/components/forms/Fields";
import { AccountPageHead } from "./AccountUI";
import styles from "./AccountForms.module.css";

const blank: Address = {
  id: "",
  label: "",
  fullName: "",
  line1: "",
  line2: "",
  city: "",
  state: "",
  postalCode: "",
  country: "Pakistan",
  phone: "",
  isDefault: false,
};

export function AddressesPage() {
  const hydrated = useCommerceHydrated();
  const addresses = useCommerceStore((state) => state.addresses);
  const addAddress = useCommerceStore((state) => state.addAddress);
  const updateAddress = useCommerceStore((state) => state.updateAddress);
  const removeAddress = useCommerceStore((state) => state.removeAddress);
  const setDefaultAddress = useCommerceStore((state) => state.setDefaultAddress);
  const pushToast = useUiStore((state) => state.pushToast);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Address | null>(null);
  const [form, setForm] = useState<Address>(blank);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirm, setConfirm] = useState<string | null>(null);

  const startAdd = () => {
    setEditing(null);
    setForm({ ...blank, id: "" });
    setErrors({});
    setOpen(true);
  };

  const startEdit = (address: Address) => {
    setEditing(address);
    setForm(address);
    setErrors({});
    setOpen(true);
  };

  const save = (event: React.FormEvent) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (!form.label.trim()) next.label = "Give it a name, like Home or Studio.";
    if (form.fullName.trim().length < 3) next.fullName = "Full name is required.";
    if (form.line1.trim().length < 3) next.line1 = "Street address is required.";
    if (!form.city.trim()) next.city = "City is required.";
    if (!form.state.trim()) next.state = "State or region is required.";
    if (!form.postalCode.trim()) next.postalCode = "Postal code is required.";
    if (!form.phone.trim()) next.phone = "A contact number helps the courier.";
    setErrors(next);
    if (Object.keys(next).length) return;

    if (editing) {
      updateAddress(form);
      pushToast({ tone: "success", title: "Address updated", message: form.label });
    } else {
      addAddress({ ...form, id: uid("addr"), isDefault: addresses.length === 0 ? true : form.isDefault });
      pushToast({ tone: "success", title: "Address added", message: form.label });
    }
    setOpen(false);
  };

  return (
    <div className={styles.page}>
      <AccountPageHead
        kicker="Details · delivery"
        title="Your addresses"
        description="Saved addresses are shared with the checkout and your vendor orders. Only the ones you add are kept."
        actions={<Button size="sm" onClick={startAdd}><Plus size={13} /> Add address</Button>}
      />

      {!hydrated ? (
        <div className={styles.twoCol}>{[0, 1].map((i) => <span key={i} className="skeleton" style={{ height: 180, borderRadius: 16 }} />)}</div>
      ) : addresses.length ? (
        <div className={styles.twoCol}>
          {addresses.map((address) => (
            <article key={address.id} className={styles.card}>
              <div className={styles.cardHeadRow}>
                <span className={styles.cardLabel}><MapPin size={12} /> {address.label}</span>
                {address.isDefault ? <span className={styles.defaultBadge}>Default</span> : null}
              </div>
              <div className={styles.addressBody}>
                <strong>{address.fullName}</strong>
                <span>{address.line1}{address.line2 ? `, ${address.line2}` : ""}</span>
                <span>{address.city}, {address.state} {address.postalCode}</span>
                <span>{address.country}</span>
                <span className={styles.muted}>{address.phone}</span>
              </div>
              <div className={styles.cardActions}>
                <button type="button" onClick={() => startEdit(address)}><Pencil size={11} /> Edit</button>
                {!address.isDefault ? (
                  <button type="button" onClick={() => { setDefaultAddress(address.id); pushToast({ tone: "success", title: "Default address set", message: address.label }); }}>
                    <Star size={11} /> Set default
                  </button>
                ) : null}
                {confirm === address.id ? (
                  <span className={styles.confirmInline}>
                    Remove?
                    <button type="button" onClick={() => { removeAddress(address.id); setConfirm(null); pushToast({ tone: "info", title: "Address removed", message: address.label }); }}>Yes</button>
                    <button type="button" onClick={() => setConfirm(null)}>No</button>
                  </span>
                ) : (
                  <button type="button" className={styles.danger} onClick={() => setConfirm(address.id)}><Trash2 size={11} /> Remove</button>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<MapPin size={22} strokeWidth={1.4} />}
          title="No addresses saved"
          description="Add one now and checkout gets a lot shorter."
          action={<Button size="sm" variant="outline" onClick={startAdd}>Add your first address</Button>}
        />
      )}

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={editing ? "Edit address" : "Add an address"}
        description="This is stored in your browser for the demo, exactly like the rest of your account state."
        footer={<><Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={save}>{editing ? "Save changes" : "Add address"}</Button></>}
      >
        <form onSubmit={save} className={styles.form}>
          <div className={styles.formRow}>
            <TextField label="Label" placeholder="Home, Studio, Parents…" value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} error={errors.label} required />
            <TextField label="Full name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} error={errors.fullName} required />
          </div>
          <TextField label="Street address" value={form.line1} onChange={(e) => setForm({ ...form, line1: e.target.value })} error={errors.line1} required />
          <TextField label="Apartment, suite (optional)" value={form.line2} onChange={(e) => setForm({ ...form, line2: e.target.value })} />
          <div className={styles.formRow3}>
            <TextField label="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} error={errors.city} required />
            <TextField label="State / region" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} error={errors.state} required />
            <TextField label="Postal code" value={form.postalCode} onChange={(e) => setForm({ ...form, postalCode: e.target.value })} error={errors.postalCode} required />
          </div>
          <div className={styles.formRow}>
            <SelectField
              label="Country"
              value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })}
              options={["Pakistan", "United States", "France", "United Kingdom", "Denmark", "Italy", "Japan", "India", "Australia"].map((country) => ({ value: country, label: country }))}
            />
            <TextField label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} error={errors.phone} required />
          </div>
          <label className={styles.checkRow}>
            <input type="checkbox" checked={form.isDefault} onChange={(e) => setForm({ ...form, isDefault: e.target.checked })} />
            Make this my default address
          </label>
        </form>
      </Modal>
    </div>
  );
}
