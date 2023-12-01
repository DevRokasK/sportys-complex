using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace sports_complex_DOMAIN.Migrations
{
    /// <inheritdoc />
    public partial class AddAdministratorSeed : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "Users",
                columns: new[] { "Id", "AccessFailedCount", "AvatarUrl", "ConcurrencyStamp", "DateBirth", "Email", "EmailConfirmed", "FirstName", "LastName", "LockoutEnabled", "LockoutEnd", "NormalizedEmail", "NormalizedUserName", "PasswordHash", "PhoneNumber", "PhoneNumberConfirmed", "SecurityStamp", "TokenRefresh", "TokenRefreshExpires", "TwoFactorEnabled", "UserName" },
                values: new object[] { 1, 0, null, "5700f086-2e99-4dad-b235-be5815742553", new DateTime(1993, 12, 8, 0, 0, 0, 0, DateTimeKind.Local), "admin@sportscontext.com", true, "Sports", "Complex", false, null, "ADMIN@SPORTSCONTEXT.COM", "ADMIN", "AQAAAAIAAYagAAAAEFe2TbCxEcH6RkTQF2aiW3z50mehAMeEmo2gNrl1XjUupN7WXyctR3/yUxBm+2hyBg==", "0000000000", true, "9cf27822-5333-432e-b8ec-8906d1dc7535", null, null, false, "Admin" });

            migrationBuilder.InsertData(
                table: "Administrators",
                columns: new[] { "Id", "Address", "IBAN", "PersonalCode", "UserId" },
                values: new object[] { 1, "Kaunas", "LT25688641516199914", "39307145517", 1 });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Administrators",
                keyColumn: "Id",
                keyValue: 1);

            migrationBuilder.DeleteData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 1);
        }
    }
}
