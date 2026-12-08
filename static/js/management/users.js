import { publicPath } from "../path.js";
import { User } from "../model/user.js";
import { modalOpenClass } from "../display.js";

document.addEventListener("alpine:init", () => {
    Alpine.data("solviManagementUsers", () => ({
        users: [],
        currentUserUUID: window.solviCurrentUserUUID || "",
        showAdminConfirm: false,
        pendingAdminUser: null,
        adminConfirmText: "",
        adminConfirming: false,
        adminConfirmPhrase: "確認しました",
        showDeleteConfirm: false,
        pendingDeleteUser: null,
        deleteConfirmText: "",
        deleteConfirming: false,
        deleteConfirmPhrase: "確認しました",
        editingLineIDUUID: "",
        lineIDOriginal: "",
        showLineIDConfirm: false,
        pendingLineIDUser: null,
        lineIDConfirming: false,

        init() {
            const el = document.getElementById("users-json");
            if (el)
                this.users = JSON.parse(el.textContent || "[]").map((dto) =>
                    User.fromJSON(dto),
                );
            this.createIcon();
        },

        get canConfirmAdmin() {
            return (
                this.adminConfirmText === this.adminConfirmPhrase &&
                !this.adminConfirming
            );
        },

        get canConfirmDelete() {
            return (
                this.deleteConfirmText === this.deleteConfirmPhrase &&
                !this.deleteConfirming
            );
        },

        isSelf(user) {
            return Boolean(
                this.currentUserUUID && user.uuid === this.currentUserUUID,
            );
        },

        async updateUser(user, payload) {
            const res = await fetch(publicPath(`/api/v1/management/users/${user.uuid}`), {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            if (!res.ok) {
                const msg = await res
                    .json()
                    .catch(() => ({ error: "更新に失敗しました" }));
                window.notice.show({
                    message: msg.error || "更新に失敗しました",
                    type: "error",
                });
                return false;
            }
            window.notice.show({
                message:
                    "更新しました。対象ユーザは再ログイン後に反映されます。",
                type: "success",
            });
            return true;
        },

        async toggleSupporter(user) {
            const next = !user.isSupporter;
            const ok = await this.updateUser(user, { isSupporter: next });
            if (ok) user.isSupporter = next;
        },

        onAdminChange(user, event) {
            const wantAdmin = event.target.checked;
            event.target.checked = user.isAdmin;
            if (wantAdmin && !user.isAdmin) {
                this.openAdminConfirm(user);
                return;
            }
            if (!wantAdmin && user.isAdmin) {
                this.applyAdminChange(user, false);
            }
        },

        openAdminConfirm(user) {
            this.pendingAdminUser = user;
            this.adminConfirmText = "";
            this.adminConfirming = false;
            this.showAdminConfirm = true;
            this.$nextTick(() => {
                this.$refs.adminConfirmInput?.focus();
            });
        },

        closeAdminConfirm() {
            if (this.adminConfirming) return;
            this.showAdminConfirm = false;
            this.pendingAdminUser = null;
            this.adminConfirmText = "";
        },

        async confirmAdminGrant() {
            if (!this.canConfirmAdmin || !this.pendingAdminUser) return;
            this.adminConfirming = true;
            const ok = await this.applyAdminChange(this.pendingAdminUser, true);
            this.adminConfirming = false;
            if (ok) this.closeAdminConfirm();
        },

        async applyAdminChange(user, next) {
            const ok = await this.updateUser(user, { isAdmin: next });
            if (ok) user.isAdmin = next;
            return ok;
        },

        async applyLineIDChange(user) {
            return await this.updateUser(user, { lineID: user.lineID });
        },

        isLineIDEditing(user) {
            return this.editingLineIDUUID === user.uuid;
        },

        lineIDIcon(user) {
            return this.isLineIDEditing(user) ? "check" : "pencil";
        },

        endLineIDEdit() {
            this.editingLineIDUUID = "";
            this.lineIDOriginal = "";
        },

        openLineIDConfirm(user) {
            this.pendingLineIDUser = user;
            this.lineIDConfirming = false;
            this.showLineIDConfirm = true;
        },

        closeLineIDConfirm(restore = false) {
            if (this.lineIDConfirming) return;
            if (restore && this.pendingLineIDUser) {
                this.pendingLineIDUser.lineID = this.lineIDOriginal;
            }
            this.showLineIDConfirm = false;
            this.pendingLineIDUser = null;
            if (restore) this.endLineIDEdit();
            this.createIcon();
        },

        async confirmLineIDChange() {
            if (this.lineIDConfirming || !this.pendingLineIDUser) return;
            this.lineIDConfirming = true;
            const user = this.pendingLineIDUser;
            const ok = await this.applyLineIDChange(user);
            this.lineIDConfirming = false;
            if (ok) {
                this.showLineIDConfirm = false;
                this.pendingLineIDUser = null;
                this.endLineIDEdit();
                this.createIcon();
            } else {
                this.showLineIDConfirm = false;
                this.pendingLineIDUser = null;
            }
        },

        onLineIDAction(user) {
            if (!this.isLineIDEditing(user)) {
                this.editingLineIDUUID = user.uuid;
                this.lineIDOriginal = user.lineID;
                this.createIcon();
                return;
            }
            if (user.lineID === this.lineIDOriginal) {
                this.endLineIDEdit();
                this.createIcon();
                return;
            }
            this.openLineIDConfirm(user);
        },

        openDeleteConfirm(user) {
            if (this.isSelf(user)) return;
            this.pendingDeleteUser = user;
            this.deleteConfirmText = "";
            this.deleteConfirming = false;
            this.showDeleteConfirm = true;
            this.$nextTick(() => {
                this.$refs.deleteConfirmInput?.focus();
            });
        },

        closeDeleteConfirm() {
            if (this.deleteConfirming) return;
            this.showDeleteConfirm = false;
            this.pendingDeleteUser = null;
            this.deleteConfirmText = "";
        },

        async confirmDeleteUser() {
            if (!this.canConfirmDelete || !this.pendingDeleteUser) return;
            this.deleteConfirming = true;
            const user = this.pendingDeleteUser;
            let deleted = false;
            try {
                const res = await fetch(
                    publicPath(`/api/v1/management/users/${user.uuid}`),
                    {
                        method: "DELETE",
                    },
                );
                if (!res.ok) {
                    const msg = await res
                        .json()
                        .catch(() => ({ error: "削除に失敗しました" }));
                    window.notice.show({
                        message: msg.error || "削除に失敗しました",
                        type: "error",
                    });
                    return;
                }
                this.users = this.users.filter((u) => u.uuid !== user.uuid);
                window.notice.show({
                    message: "削除しました",
                    type: "success",
                });
                deleted = true;
            } finally {
                this.deleteConfirming = false;
            }
            if (deleted) this.closeDeleteConfirm();
        },

        adminModalClass() {
            return modalOpenClass(this.showAdminConfirm);
        },

        deleteModalClass() {
            return modalOpenClass(this.showDeleteConfirm);
        },

        lineIDModalClass() {
            return modalOpenClass(this.showLineIDConfirm);
        },

        pendingAdminUserName() {
            return this.pendingAdminUser?.name ?? "";
        },

        pendingAdminUserEmailSuffix() {
            if (!this.pendingAdminUser) return "";
            return `（${this.pendingAdminUser.email}）`;
        },

        pendingDeleteUserName() {
            return this.pendingDeleteUser?.name ?? "";
        },

        pendingDeleteUserEmailSuffix() {
            if (!this.pendingDeleteUser) return "";
            return `（${this.pendingDeleteUser.email}）`;
        },

        pendingLineIDUserName() {
            return this.pendingLineIDUser?.name ?? "";
        },

        pendingLineIDUserEmailSuffix() {
            if (!this.pendingLineIDUser) return "";
            return `（${this.pendingLineIDUser.email}）`;
        },

        isSelfAdmin(user) {
            return this.isSelf(user) && user.isAdmin;
        },

        createIcon() {
            this.$nextTick(() => {
                if (typeof lucide !== "undefined") lucide.createIcons();
            });
        },

    }));
});
