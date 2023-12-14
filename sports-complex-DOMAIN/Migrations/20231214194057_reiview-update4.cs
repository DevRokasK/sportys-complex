using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace sports_complex_DOMAIN.Migrations
{
    /// <inheritdoc />
    public partial class reiviewupdate4 : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "ConcurrencyStamp", "SecurityStamp" },
                values: new object[] { "5ae4c5c8-a740-471a-aa7d-1fcdec7d9c35", "e6b3270b-5fee-4285-8326-5195d3c3932f" });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "ConcurrencyStamp", "SecurityStamp" },
                values: new object[] { "e315cf24-e426-4d1c-94ff-2214cbb15289", "d5c474c9-62f5-491e-8b3e-aa971fc15dcb" });
        }
    }
}
