#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="387"
SKILL_SLUG="agr-geographical-indication-brand"
REPO_URL="https://github.com/vbc-official/agr-geographical-indication-brand.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Thông tin đặc sản & danh tiếng" "Tên sản phẩm gắn với địa danh, lịch sử hình thành, đặc tính chất lượng khác biệt do điều kiện tự nhiên/con người tạo nên."
  printf '  - %s: %s\n' "Phạm vi khu vực địa lý" "Bản đồ hành chính các xã/huyện sản xuất đặc sản, điều kiện thổ nhưỡng, khí hậu đặc trưng."
  printf '  - %s: %s\n' "Tổ chức đứng đơn dự kiến" "UBND tỉnh/huyện (đối với GI/Nhãn hiệu chứng nhận) hoặc Hội/Hiệp hội/HTX nông dân (đối với Nhãn hiệu tập thể)."
  printf '  - %s: %s\n' "Hệ thống kiểm soát chất lượng" "Tiêu chuẩn kỹ thuật đặc trưng của sản phẩm và cơ chế kiểm tra, cấp tem nhãn cho các hộ sản xuất."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Bảng so sánh lựa chọn giữa Chỉ dẫn địa lý, Nhãn hiệu chứng nhận và Nhãn hiệu tập thể"
  printf '%s\n' "2. [ ] Đề cương Bản mô tả tính chất đặc thù và Hồ sơ xin phép sử dụng tên địa danh"
  printf '%s\n' "3. [ ] Dự thảo Quy chế quản lý, kiểm soát chất lượng và cấp phát tem nhãn đặc sản"
  printf '%s\n' "4. [ ] Checklist hồ sơ đăng ký bảo hộ tại Cục Sở hữu trí tuệ theo Thông tư 23/2023/TT-BKHCN"
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
